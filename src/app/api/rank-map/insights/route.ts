import { NextRequest, NextResponse } from 'next/server';
import { cached, DAY } from '@/lib/cache';
import {
  findSerpLocation,
  getCredits,
  getKeywordVolumes,
  getReferringDomains,
  getReviewStats,
  hostOf,
  type RefDomain,
  type ReviewStats,
} from '@/lib/openseoInsights';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const NOINDEX = { 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Cache-Control': 'no-store' };
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NOINDEX });

export async function GET() {
  try {
    const r = await cached('rm:credits', getCredits, 300, (v) => v.credits !== null);
    return json(r.value);
  } catch {
    return json({ credits: null });
  }
}

export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  try {
    const action = String(body?.action || '');

    if (action === 'volumes') {
      const raw: string[] = Array.isArray(body.keywords) ? body.keywords : [];
      const kws = [...new Set(raw.map((k) => String(k).trim().toLowerCase()).filter(Boolean))].slice(0, 25);
      if (!kws.length) return json({ locationName: null, volumes: [] });

      const city = String(body.city || '').trim();
      let locationName: string | null = null;
      if (city) {
        locationName = (
          await cached(`rm:serploc:${city.toLowerCase()}`, () => findSerpLocation(city), 30 * DAY, (v) => !!v)
        ).value;
      }
      const key = `rm:kwvol:${(locationName || 'us').toLowerCase()}:${kws.join('|')}`;
      const volumes = (await cached(key, () => getKeywordVolumes(kws, locationName), 7 * DAY, (v) => v.length > 0)).value;
      return json({ locationName, volumes });
    }

    if (action === 'backlinks') {
      const yourDomain = hostOf(body.yourWebsite);
      const rawComps: { title?: string; website?: string }[] = Array.isArray(body.competitors) ? body.competitors : [];
      const seenDomains = new Set<string>(yourDomain ? [yourDomain] : []);
      const compTargets: { title: string; domain: string }[] = [];
      for (const c of rawComps) {
        const d = hostOf(c?.website);
        if (!d || seenDomains.has(d)) continue;
        seenDomains.add(d);
        compTargets.push({ title: String(c.title || d), domain: d });
        if (compTargets.length >= 3) break;
      }

      const fetchDomains = (domain: string) =>
        cached(`rm:refdom:${domain}`, () => getReferringDomains(domain), 7 * DAY, (v) => v.length > 0).then((r) => r.value);

      const [yourRefs, ...compRefsList] = await Promise.all([
        yourDomain ? fetchDomains(yourDomain) : Promise.resolve([] as RefDomain[]),
        ...compTargets.map((c) => fetchDomains(c.domain)),
      ]);

      const yourSet = new Set(yourRefs.map((r) => r.domain));
      const gapMap = new Map<string, { domain: string; rank: number | null; url?: string; dofollow?: boolean; rivals: string[] }>();
      const rivals = compTargets.map((c, idx) => {
        const refs = compRefsList[idx] || [];
        for (const r of refs) {
          if (yourSet.has(r.domain)) continue;
          const existing = gapMap.get(r.domain);
          if (existing) {
            if (!existing.rivals.includes(c.title)) existing.rivals.push(c.title);
            if ((r.rank ?? 0) > (existing.rank ?? 0)) existing.rank = r.rank;
          } else {
            gapMap.set(r.domain, { ...r, rivals: [c.title] });
          }
        }
        return { title: c.title, domain: c.domain, count: refs.length };
      });

      const gap = [...gapMap.values()]
        .sort((a, b) => b.rivals.length - a.rivals.length || (b.rank ?? 0) - (a.rank ?? 0))
        .slice(0, 25);

      return json({
        yourDomain,
        yourCount: yourDomain ? yourRefs.length : null,
        rivals,
        gap,
      });
    }

    if (action === 'reviews') {
      const cid = String(body.cid || '').trim();
      if (!cid) return json({ error: 'Missing cid' }, 400);
      const rivalCid = body.rivalCid ? String(body.rivalCid).trim() : '';
      const taskId = body.taskId ? String(body.taskId) : undefined;
      const rivalTaskId = body.rivalTaskId ? String(body.rivalTaskId) : undefined;

      const fetchRev = (targetCid: string, tId?: string): Promise<ReviewStats> => {
        if (tId) return getReviewStats(targetCid, tId);
        return cached(`rm:rev:${targetCid}`, () => getReviewStats(targetCid), DAY, (v) => v.status === 'ready').then((r) => r.value);
      };

      const [you, rival] = await Promise.all([
        fetchRev(cid, taskId),
        rivalCid ? fetchRev(rivalCid, rivalTaskId) : Promise.resolve(null),
      ]);

      const processing = you.status === 'processing' || rival?.status === 'processing';
      return json({ status: processing ? 'processing' : 'ready', you, rival });
    }

    return json({ error: 'Unknown action' }, 400);
  } catch (e: any) {
    console.error('[rank-map/insights]', e);
    return json({ error: e?.message?.replace(/Bearer\s+\S+/g, 'Bearer ***') || 'Insights request failed' }, 502);
  }
}
