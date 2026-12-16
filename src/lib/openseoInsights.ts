import 'server-only';
import { callTool } from './openseo';

/**
 * Extra OpenSEO tools used by the rank map's insight cards. Response shapes are parsed
 * defensively (several field names accepted) because OpenSEO's structuredContent evolves.
 */
const projectId = () => process.env.OPENSEO_PROJECT_ID?.trim() || 'bb80d9a6-61f3-47e4-b118-88bddbd27710';

const pick = (o: any, ...keys: string[]) => {
  for (const k of keys) if (o?.[k] !== undefined && o?.[k] !== null) return o[k];
  return undefined;
};
const firstArray = (o: any, ...keys: string[]): any[] => {
  if (Array.isArray(o)) return o;
  for (const k of keys) if (Array.isArray(o?.[k])) return o[k];
  return [];
};
const num = (v: any): number | undefined => {
  if (v && typeof v === 'object') v = pick(v, 'value', 'rating', 'amount');
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

// ---------- Credits ----------

/** Finds the first numeric field that looks like a credit balance anywhere in the object. */
function findCredits(o: any, depth = 0): number | undefined {
  if (!o || typeof o !== 'object' || depth > 4) return undefined;
  for (const [k, v] of Object.entries(o)) {
    if (/credit|balance/i.test(k) && /remain|balance|available|credits$/i.test(k) && Number.isFinite(Number(v)) && typeof v !== 'boolean') {
      return Number(v);
    }
  }
  for (const v of Object.values(o)) {
    const r = findCredits(v, depth + 1);
    if (r !== undefined) return r;
  }
  return undefined;
}

export async function getCredits(): Promise<{ credits: number | null; plan?: string }> {
  const sc: any = await callTool('whoami', {});
  return { credits: findCredits(sc) ?? null, plan: pick(sc, 'plan', 'planName', 'mode') };
}

// ---------- Local keyword volume ----------

export async function findSerpLocation(city: string): Promise<string | null> {
  const sc: any = await callTool('search_serp_locations', { query: city.slice(0, 100), countryCode: 'us' });
  const rows = firstArray(sc, 'locations', 'results', 'items');
  const want = city.split(',')[0].trim().toLowerCase();
  const row =
    rows.find((r) => /city/i.test(String(pick(r, 'locationType', 'location_type', 'type') ?? '')) &&
      String(pick(r, 'locationName', 'location_name', 'name') ?? '').toLowerCase().startsWith(want)) ?? rows[0];
  return row ? String(pick(row, 'locationName', 'location_name', 'name')) : null;
}

export type KwVolume = { keyword: string; volume: number | null; cpc: number | null; kd: number | null };

export async function getKeywordVolumes(keywords: string[], locationName?: string | null): Promise<KwVolume[]> {
  const args: Record<string, unknown> = { projectId: projectId(), keywords: keywords.slice(0, 50), includeMonthlyTrends: false };
  if (locationName) args.locationName = locationName;
  const sc: any = await callTool('get_keyword_metrics', args);
  return firstArray(sc, 'keywords', 'results', 'items', 'rows').map((r) => ({
    keyword: String(pick(r, 'keyword', 'term') ?? '').toLowerCase(),
    volume: num(pick(r, 'searchVolume', 'search_volume', 'volume')) ?? null,
    cpc: num(pick(r, 'cpc')) ?? null,
    kd: num(pick(r, 'keywordDifficulty', 'keyword_difficulty', 'kd')) ?? null,
  }));
}

// ---------- Backlink gap ----------

export type RefDomain = { domain: string; rank: number | null; url?: string; dofollow?: boolean };

export function hostOf(u?: string): string | null {
  if (!u) return null;
  try {
    const h = new URL(/^https?:/i.test(u) ? u : `https://${u}`).hostname.replace(/^www\./, '');
    // Social / directory profiles aren't a business's own site — no point auditing their links.
    if (/(facebook|instagram|yelp|google|linkedin|nextdoor|angi|homeadvisor|thumbtack|houzz|bbb)\./i.test(h)) return null;
    return h;
  } catch {
    return null;
  }
}

export async function getReferringDomains(domain: string): Promise<RefDomain[]> {
  const sc: any = await callTool('get_backlinks_profile', {
    projectId: projectId(),
    target: domain,
    scope: 'domain',
    mode: 'one_per_domain',
    pageSize: 100,
    sortField: 'domainRank',
    sortOrder: 'desc',
    filters: { hideLost: true, hideBroken: true },
  });
  const rows = firstArray(sc, 'backlinks', 'items', 'results', 'rows');
  const out = new Map<string, RefDomain>();
  for (const r of rows) {
    const d = String(pick(r, 'domainFrom', 'domain_from', 'referringDomain', 'domain') ?? hostOf(pick(r, 'urlFrom', 'url_from')) ?? '')
      .replace(/^www\./, '').toLowerCase();
    if (!d || out.has(d)) continue;
    const df = pick(r, 'dofollow', 'isDofollow');
    const lt = pick(r, 'linkType', 'type');
    out.set(d, {
      domain: d,
      rank: num(pick(r, 'domainRank', 'domain_from_rank', 'domainFromRank', 'rank')) ?? null,
      url: pick(r, 'urlFrom', 'url_from', 'sourceUrl'),
      dofollow: df !== undefined ? Boolean(df) : lt ? lt === 'dofollow' : undefined,
    });
  }
  return [...out.values()];
}

// ---------- Reviews ----------

export type ReviewStats = {
  status: 'ready' | 'processing';
  taskId?: string;
  sampled: number;
  avgRating: number | null;
  replyRate: number | null;
  latestDaysAgo: number | null;
  perMonth: number | null;
  lowUnanswered: number;
  recent: { rating: number | null; text: string; when: string | null; replied: boolean }[];
};

function reviewDate(r: any): Date | null {
  const raw = pick(r, 'timestamp', 'publishedAt', 'published_at', 'date', 'time');
  if (raw) {
    const d = new Date(typeof raw === 'number' && raw < 1e12 ? raw * 1000 : raw);
    if (!Number.isNaN(d.getTime())) return d;
  }
  // "3 weeks ago" style fallback
  const ago = String(pick(r, 'timeAgo', 'time_ago', 'relativeTime') ?? '');
  const m = ago.match(/(\d+|a|an)\s+(day|week|month|year)/i);
  if (!m) return null;
  const n = /^\d+$/.test(m[1]) ? Number(m[1]) : 1;
  const days = { day: 1, week: 7, month: 30, year: 365 }[m[2].toLowerCase() as 'day'] * n;
  return new Date(Date.now() - days * 864e5);
}

export async function getReviewStats(cid: string, taskId?: string): Promise<ReviewStats> {
  const args: Record<string, unknown> = { projectId: projectId(), cid, depth: 30, sortBy: 'newest' };
  if (taskId) args.taskId = taskId;
  const sc: any = await callTool('get_business_reviews', args);
  const empty = { sampled: 0, avgRating: null, replyRate: null, latestDaysAgo: null, perMonth: null, lowUnanswered: 0, recent: [] };
  if (sc?.status === 'processing') return { status: 'processing', taskId: pick(sc, 'taskId', 'task_id'), ...empty };
  const rows = firstArray(sc, 'reviews', 'items', 'results');
  const parsed = rows.map((r) => {
    const reply = pick(r, 'ownerAnswer', 'owner_answer', 'ownerReply', 'owner_reply', 'response', 'reply');
    return {
      rating: num(pick(r, 'rating', 'stars', 'score')) ?? null,
      text: String(pick(r, 'text', 'reviewText', 'review_text', 'snippet') ?? '').slice(0, 220),
      date: reviewDate(r),
      replied: Boolean(reply && (typeof reply !== 'object' || pick(reply, 'text', 'answer'))),
    };
  });
  if (!parsed.length) return { status: 'ready', ...empty };
  const rated = parsed.filter((p) => p.rating !== null);
  const dated = parsed.map((p) => p.date).filter(Boolean) as Date[];
  const newest = dated.length ? Math.max(...dated.map((d) => d.getTime())) : null;
  const oldest = dated.length ? Math.min(...dated.map((d) => d.getTime())) : null;
  const spanMonths = newest && oldest ? Math.max(0.5, (newest - oldest) / (30 * 864e5)) : null;
  return {
    status: 'ready',
    sampled: parsed.length,
    avgRating: rated.length ? +(rated.reduce((a, p) => a + p.rating!, 0) / rated.length).toFixed(2) : null,
    replyRate: Math.round((parsed.filter((p) => p.replied).length / parsed.length) * 100),
    latestDaysAgo: newest ? Math.round((Date.now() - newest) / 864e5) : null,
    perMonth: spanMonths && dated.length > 1 ? +(dated.length / spanMonths).toFixed(1) : null,
    lowUnanswered: parsed.filter((p) => p.rating !== null && p.rating <= 3 && !p.replied).length,
    recent: parsed.slice(0, 3).map((p) => ({ rating: p.rating, text: p.text, when: p.date?.toISOString() ?? null, replied: p.replied })),
  };
}
