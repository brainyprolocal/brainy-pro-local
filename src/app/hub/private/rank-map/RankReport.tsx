'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import s from './rankmap.module.css';

const RankMapLeaflet = dynamic(() => import('./RankMapLeaflet'), { ssr: false });

type Data = any;

export function getDisplayArea(biz: any, searchedNear?: string): string {
  if (biz?.address) {
    const parts = biz.address.split(',').map((p: string) => p.trim()).filter(Boolean);
    if (/^(usa|us|united states)$/i.test(parts[parts.length - 1] || '')) parts.pop();
    if (parts.length >= 2) {
      const city = parts[parts.length - 2];
      const state = parts[parts.length - 1].split(' ')[0];
      return `${city}, ${state}`;
    }
  }
  if (searchedNear) return searchedNear.split(',')[0].trim();
  return 'your target service area';
}

export function Stars({ v }: { v?: number }) {
  if (v === undefined || !Number.isFinite(v)) return <span className={s.muted}>No rating</span>;
  const full = Math.round(v);
  return (
    <span>
      <span className={s.stars}>{'★'.repeat(full)}{'☆'.repeat(Math.max(0, 5 - full))}</span>{' '}
      <span className={s.muted}>{v.toFixed(1)}</span>
    </span>
  );
}

const tone = (r: number | null) => (!r ? s.n : r <= 3 ? s.g : r <= 10 ? s.a : s.r);
const topics = (o: Record<string, unknown> | undefined, n: number) =>
  Object.entries(o || {}).sort((a, b) => Number(b[1]) - Number(a[1])).slice(0, n);

const WORD: Record<string, string> = { N: 'north', S: 'south', E: 'east', W: 'west' };
function weakRegion(cells: any[]): string | null {
  const weak = cells.filter((c) => (!c.rank || c.rank > 3) && c.dir);
  if (!weak.length) return null;
  const cnt: Record<string, number> = {};
  weak.forEach((c) => c.dir.split('').forEach((ch: string) => (cnt[ch] = (cnt[ch] || 0) + 1)));
  const keys = Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([k]) => k);
  if (keys.length >= 4 && cnt[keys[3]] >= cnt[keys[0]] * 0.6) return 'all around the grid';
  return `to the ${keys.slice(0, 2).map((k) => WORD[k]).join('/')}`;
}

/** Results at one grid point: the full pack if we have it, otherwise #1 + the business's own rank. */
function pointResults(c: any, biz: any): { rank: number; title: string; you: boolean }[] {
  if (c.results?.length) {
    return [...c.results].sort((a: any, b: any) => a.rank - b.rank).slice(0, 5)
      .map((r: any) => ({ rank: r.rank, title: r.title, you: r.cid === biz.cid }));
  }
  const out: { rank: number; title: string; you: boolean }[] = [];
  if (c.topResult && c.rank !== 1) out.push({ rank: 1, title: c.topResult.title, you: false });
  if (c.rank) out.push({ rank: c.rank, title: biz.title, you: true });
  return out;
}

export default function RankReport({ data, readOnly = false, onRescan, toolbar }: {
  data: Data;
  readOnly?: boolean;
  onRescan?: () => void;
  toolbar?: React.ReactNode;
}) {
  const [view, setView] = useState<'map' | 'grid'>('map');
  const [profile, setProfile] = useState<any | null>(null);
  const [sel, setSel] = useState<any | null>(null);
  const [bl, setBl] = useState<{ state: 'idle' | 'busy' | 'ready' | 'err'; data?: any; err?: string }>({ state: 'idle' });
  const [rev, setRev] = useState<{ state: 'idle' | 'busy' | 'ready' | 'err'; data?: any; err?: string }>({ state: 'idle' });
  const revTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (revTimer.current) clearTimeout(revTimer.current); }, []);

  const biz = data.biz;
  const size: number = data.gridSize;
  const m = data.summary;
  const sorted = [...data.cells].sort((a: any, b: any) => a.gr - b.gr || a.gc - b.gc);
  // "Top rival" = the strongest competitor that actually has review-topic data.
  const rival = data.competitors?.find((c: any) => c.placeTopics && Object.keys(c.placeTopics).length);
  const leadRival = data.competitors?.[0] || null;
  const area = getDisplayArea(biz, data.searchedNear);
  const town = area.split(',')[0];
  const weakWhere = weakRegion(data.cells);
  const zoneRivals = (data.competitors || []).filter((c: any) => c.wins > 0 && c.website).slice(0, 3);
  const category = (biz.category || 'your industry').toLowerCase();
  const selResults = sel ? pointResults(sel, biz) : [];

  async function loadBacklinks() {
    setBl({ state: 'busy' });
    try {
      const comps = (data.competitors || []).filter((c: any) => c.website).slice(0, 5).map((c: any) => ({ title: c.title, website: c.website }));
      const res = await fetch('/api/rank-map/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'backlinks', yourWebsite: biz.website, competitors: comps }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || 'Failed to load backlinks');
      setBl({ state: 'ready', data: j });
    } catch (e: any) {
      setBl({ state: 'err', err: e?.message || 'Failed to load backlinks' });
    }
  }

  async function loadReviews(taskId?: string, rivalTaskId?: string, attempt = 0) {
    if (revTimer.current) clearTimeout(revTimer.current);
    setRev((prev) => ({ ...prev, state: 'busy', err: undefined }));
    try {
      const res = await fetch('/api/rank-map/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'reviews',
          cid: biz.cid,
          rivalCid: leadRival?.cid,
          taskId,
          rivalTaskId,
        }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || 'Failed to load reviews');
      if (j.status === 'processing') {
        if (attempt >= 6) {
          setRev({ state: 'err', err: 'Reviews are still processing on Google. Try again in a minute.' });
          return;
        }
        revTimer.current = setTimeout(() => loadReviews(j.you?.taskId, j.rival?.taskId, attempt + 1), 30_000);
        return;
      }
      setRev({ state: 'ready', data: j });
    } catch (e: any) {
      setRev({ state: 'err', err: e?.message || 'Failed to load reviews' });
    }
  }

  return (
    <>
      <div className={s.stats}>
        {[
          { v: m.arp ?? '—', l: 'Avg rank (ARP)', t: 'Average position where the business appears' },
          { v: m.atrp ?? '—', l: 'Avg total rank (ATRP)', t: 'Average over all points; not-in-pack counts as 21' },
          { v: `${m.solv}%`, l: 'Share of local voice', t: 'Share of points where the business is top 3', c: '#7cf0c5' },
          { v: `${m.pointsFound}/${m.pointsSearched}`, l: 'Points ranked' },
          { v: m.top3Count, l: 'Top-3 spots', c: '#7cf0c5' },
          { v: m.top10Count, l: 'Top-10 spots', c: '#ffd27a' },
        ].map((x) => (
          <div key={x.l} className={`${s.card} ${s.stat}`} title={x.t}>
            <div className={s.statv} style={x.c ? { color: x.c } : undefined}>{x.v}</div>
            <div className={s.statl}>{x.l}</div>
          </div>
        ))}
      </div>

      <div className={s.main}>
        <div className={`${s.card} ${s.gridcard}`}>
          <div className={s.row} style={{ marginTop: 0, justifyContent: 'space-between' }}>
            <div className={s.storyk} style={{ margin: 0 }}>
              “{data.keyword}” · {size}×{size} @ {data.spacingKm} km · {data.device === 'desktop' ? 'desktop' : 'mobile'}
              {data.scannedAt && <span className={s.muted}> · scanned {new Date(data.scannedAt).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span>}
              {!readOnly && data.cacheHits?.includes('grid') && <span className={`${s.muted} ${s.noPrint}`}> · cached (no credits)</span>}
              {!readOnly && onRescan && data.cacheHits?.includes('grid') && (
                <button type="button" className={`${s.linkBtn} ${s.noPrint}`} onClick={onRescan}
                  title="Run a brand-new scan now (uses credits)">↻ Rescan now</button>
              )}
            </div>
            <div className={`${s.toggle} ${s.noPrint}`}>
              <button type="button" className={view === 'map' ? s.on : ''} onClick={() => setView('map')}>Map</button>
              <button type="button" className={view === 'grid' ? s.on : ''} onClick={() => setView('grid')}>Grid</button>
            </div>
          </div>

          {view === 'map' ? (
            <RankMapLeaflet cells={data.cells} storefront={data.storefront} onSelect={setSel} />
          ) : (
            <div style={{ position: 'relative' }}>
              <div className={s.compass}><span style={{ top: 3, color: '#fff' }}>N</span><span style={{ right: 5 }}>E</span><span style={{ bottom: 3 }}>S</span><span style={{ left: 5 }}>W</span></div>
              <div className={s.grid} style={{ gridTemplateColumns: `repeat(${size}, 1fr)`, maxWidth: 560 }}>
                {sorted.map((c: any) => (
                  <div key={`${c.gr}-${c.gc}`} className={s.cell} style={{ cursor: 'pointer' }} onClick={() => setSel(c)}
                    title={c.topResult ? `#1 here: ${c.topResult.title}` : undefined}>
                    <div className={`${s.bubble} ${tone(c.rank)}`}
                      style={sel && sel.gr === c.gr && sel.gc === c.gc ? { outline: '2px solid #fff', outlineOffset: 2 } : undefined}>
                      {c.rank ?? '–'}
                      {c.isStore && <span className={s.star}>★</span>}
                    </div>
                    <div className={s.town}>{c.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className={s.legend}>
            <span><i className={`${s.dot} ${s.g}`} />Top 3</span>
            <span><i className={`${s.dot} ${s.a}`} />4–10</span>
            <span><i className={`${s.dot} ${s.r}`} />11+</span>
            <span><i className={`${s.dot} ${s.n}`} />Not ranked</span>
            {data.storefront && <span><span style={{ color: '#ffcf5c' }}>★</span> Storefront</span>}
            <span className={`${s.muted} ${s.noPrint}`}>· click any point to see who ranks there</span>
          </div>

          {sel && (
            <div className={s.noPrint} style={{ marginTop: 12, padding: 12, borderRadius: 12, border: '1px solid #1a2240', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <b style={{ color: '#fff', fontSize: 14 }}>{sel.label} · {sel.rank ? `you rank #${sel.rank}` : 'you are not in the pack'}</b>
                <button type="button" className={s.linkBtn} onClick={() => setSel(null)}>Close ✕</button>
              </div>
              {selResults.length ? (
                <ol style={{ margin: 0, paddingLeft: 0, listStyle: 'none', fontSize: 13 }}>
                  {selResults.map((r) => (
                    <li key={`${r.rank}-${r.title}`} style={{ padding: '3px 0', color: r.you ? '#7cf0c5' : '#cfd6ea', fontWeight: r.you ? 700 : 400 }}>
                      #{r.rank} {r.title}{r.you ? ' (you)' : ''}
                    </li>
                  ))}
                </ol>
              ) : <div className={s.muted}>No pack results recorded at this point.</div>}
              {!sel.results?.length && <div className={s.muted} style={{ marginTop: 6, fontSize: 12 }}>Only the #1 result and your own position were returned for this point.</div>}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className={s.card}>
            <div className={s.storyk}>The story</div>
            <p className={s.story} style={{ margin: 0 }}>{data.story}</p>
            <div className={`${s.row} ${s.noPrint}`}>
              <button className={s.ghost} onClick={() => window.print()}>⤓ Client report (PDF)</button>
              {toolbar}
            </div>
          </div>

          <div className={s.card}>
            <div className={s.storyk}>Competitive field</div>
            <div className={s.comps}>
              <div className={`${s.comp} ${s.you}`}>
                <div>
                  <div><b>{readOnly ? 'Your business' : 'You'}</b> · {biz.title}</div>
                  <div className={s.muted}><Stars v={biz.rating} /> {biz.reviewCount !== undefined && `· ${biz.reviewCount} reviews`}</div>
                </div>
                <span className={s.badge}>{data.you.wins ? `★ #1 ${data.you.region} (${data.you.wins})` : 'No #1 spots'}</span>
              </div>
              {data.competitors.filter((c: any) => c.wins > 0).map((c: any) => (
                <button key={c.cid} className={s.comp} onClick={() => setProfile(c)}>
                  <div>
                    <div><b>{c.title}</b></div>
                    <div className={s.muted}><Stars v={c.rating} /> {c.reviewCount !== undefined && `· ${c.reviewCount} reviews`}</div>
                    <div className={s.cats}>
                      {[c.category, ...(c.additionalCategories || [])].filter(Boolean).slice(0, 3).map((k: string) => <span key={k} className={s.cat}>{k}</span>)}
                    </div>
                  </div>
                  <span className={s.badge}>★ #1 {c.region} ({c.wins})</span>
                </button>
              ))}
              {!data.competitors.some((c: any) => c.wins > 0) && <div className={s.muted}>Nobody else holds #1 anywhere on this grid.</div>}
            </div>
          </div>
        </div>
      </div>

      <div className={s.card} style={{ marginTop: 18 }}>
        <div className={s.storyk}>Competitor share across the grid</div>
        <table className={s.table}>
          <thead>
            <tr>
              <th>Business</th><th>Rating</th><th>Reviews</th><th>#1 spots</th>
              {data.hasFullResults && <><th>Top-3 spots</th><th>SoLV</th><th>ATRP</th></>}
            </tr>
          </thead>
          <tbody>
            <tr className={s.youRow}>
              <td><b>{biz.title}</b> <span className={s.muted}>(you)</span></td>
              <td>{biz.rating?.toFixed(1) ?? '—'}</td>
              <td>{biz.reviewCount ?? '—'}</td>
              <td>{data.you.wins}</td>
              {data.hasFullResults && <><td>{data.you.top3}</td><td>{data.you.solv}%</td><td>{data.you.atrp}</td></>}
            </tr>
            {data.competitors.map((c: any) => (
              <tr key={c.cid} onClick={() => setProfile(c)} style={{ cursor: 'pointer' }}>
                <td>{c.title}</td>
                <td>{c.rating?.toFixed(1) ?? '—'}</td>
                <td>{c.reviewCount ?? '—'}</td>
                <td>{c.wins}</td>
                {data.hasFullResults && <><td>{c.top3}</td><td>{c.solv}%</td><td>{c.atrp}</td></>}
              </tr>
            ))}
          </tbody>
        </table>
        {!data.hasFullResults && (
          <div className={s.muted} style={{ marginTop: 8 }}>Competitor share is measured by #1 positions held across the scan grid.</div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 18, marginTop: 18 }}>
        <div className={s.card}>
          <div className={s.storyk}>Google Category Gap Analysis</div>
          <div style={{ fontSize: 13, color: '#9aa5c6', marginBottom: 12 }}>
            Secondary categories are the #1 quick-win ranking signal on Google Maps. Here is how your profile compares to top competitors:
          </div>
          <div style={{ marginBottom: 14 }}>
            <div className={s.label} style={{ marginBottom: 6 }}>Your Current Categories</div>
            <div className={s.cats}>
              {data.categoryAudit?.yourCategories?.map((c: string) => (
                <span key={c} className={s.cat} style={{ borderColor: '#7cf0c5', color: '#7cf0c5' }}>✓ {c}</span>
              ))}
            </div>
          </div>
          <div>
            <div className={s.label} style={{ marginBottom: 6 }}>Categories Used by Competitors (Opportunities)</div>
            {data.categoryAudit?.missingCategories?.length ? (
              <div className={s.cats}>
                {data.categoryAudit.missingCategories.map((item: any) => (
                  <span key={item.category} className={s.cat} style={{ borderColor: '#ffd27a', color: '#ffd27a' }}>
                    + {item.category} <span style={{ opacity: 0.7, fontSize: 10 }}>({item.competitorCount} rivals)</span>
                  </span>
                ))}
              </div>
            ) : (
              <div className={s.muted}>You cover all categories used by top rivals in this scan!</div>
            )}
          </div>
        </div>

        <div className={s.card}>
          <div className={s.storyk}>Review Topics &amp; Customer Signals</div>
          <div style={{ fontSize: 13, color: '#9aa5c6', marginBottom: 12 }}>
            Keywords Google extracts from customer reviews (higher number = mentioned more often):
          </div>
          {topics(biz.placeTopics, 10).length ? (
            <div>
              <div className={s.label} style={{ marginBottom: 6 }}>Your Top Review Mentions</div>
              <div className={s.cats}>
                {topics(biz.placeTopics, 10).map(([topic, weight]) => (
                  <span key={topic} className={s.cat} style={{ background: 'rgba(91,124,255,0.1)', borderColor: '#5b7cff', color: '#cfd6ea' }}>
                    {topic} <span style={{ color: '#7cf0c5', fontWeight: 600 }}>({String(weight)})</span>
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className={s.muted}>No prominent place topics extracted from current reviews.</div>
          )}
          {rival && (
            <div style={{ marginTop: 14 }}>
              <div className={s.label} style={{ marginBottom: 6 }}>Top Rival Review Mentions ({rival.title})</div>
              <div className={s.cats}>
                {topics(rival.placeTopics, 8).map(([topic, weight]) => {
                  const shared = biz.placeTopics && topic in biz.placeTopics;
                  return (
                    <span key={topic} className={s.cat} style={{ background: 'rgba(255,255,255,0.03)', ...(shared ? {} : { borderColor: '#ffd27a', color: '#ffd27a' }) }}
                      title={shared ? 'Your reviews mention this too' : 'Your reviews don\u2019t mention this — a gap to close'}>
                      {shared ? '' : '+ '}{topic} <span style={{ opacity: 0.6, fontSize: 10 }}>({String(weight)})</span>
                    </span>
                  );
                })}
              </div>
              <div className={s.muted} style={{ marginTop: 6, fontSize: 12 }}>Gold = topics your rival is praised for that your reviews don&apos;t mention yet.</div>
            </div>
          )}
          {!readOnly && (
            <div className={s.noPrint} style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid #1a2240' }}>
              {rev.state === 'idle' && (
                <button type="button" className={s.ghost} onClick={() => loadReviews()}>
                  Load review velocity &amp; replies
                </button>
              )}
              {rev.state === 'busy' && (
                <div className={s.loader}><div className={s.spin} />Fetching recent Google reviews &amp; owner replies…</div>
              )}
              {rev.state === 'err' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span className={s.muted} style={{ color: '#ff9b9b' }}>{rev.err}</span>
                  <button type="button" className={s.ghost} onClick={() => loadReviews()}>Retry</button>
                </div>
              )}
            </div>
          )}
          {rev.state === 'ready' && rev.data && (
            <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid #1a2240' }}>
              <div className={s.label} style={{ marginBottom: 8 }}>Review Velocity &amp; Reply Rate (Latest {rev.data.you?.sampled || 0} Reviews)</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
                {[
                  { label: 'You', sub: biz.title, stats: rev.data.you, accent: '#7cf0c5' },
                  ...(rev.data.rival && leadRival ? [{ label: 'Top Rival', sub: leadRival.title, stats: rev.data.rival, accent: '#ffd27a' }] : []),
                ].map((side) => (
                  <div key={side.label} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid #1a2240', borderRadius: 10, padding: 10 }}>
                    <div style={{ fontSize: 12, color: side.accent, fontWeight: 700, marginBottom: 4 }}>{side.label} · {side.sub}</div>
                    <div style={{ fontSize: 12, color: '#cfd6ea', lineHeight: 1.6 }}>
                      <div>Pace: <b>{side.stats.perMonth != null ? `${side.stats.perMonth}/mo` : '—'}</b> · Latest: <b>{side.stats.latestDaysAgo != null ? (side.stats.latestDaysAgo === 0 ? 'today' : `${side.stats.latestDaysAgo}d ago`) : '—'}</b></div>
                      <div>Reply rate: <b>{side.stats.replyRate != null ? `${side.stats.replyRate}%` : '—'}</b> · Unanswered ≤3★: <b style={side.stats.lowUnanswered > 0 ? { color: '#ff9b9b' } : undefined}>{side.stats.lowUnanswered}</b></div>
                    </div>
                  </div>
                ))}
              </div>
              {rev.data.you?.recent?.length > 0 && (
                <div style={{ marginTop: 10 }}>
                  <div className={s.label} style={{ marginBottom: 4 }}>Your Most Recent Reviews</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {rev.data.you.recent.map((r: any, idx: number) => (
                      <div key={idx} style={{ fontSize: 12, color: '#9aa5c6', background: 'rgba(255,255,255,0.015)', padding: '6px 10px', borderRadius: 8 }}>
                        <span style={{ color: '#ffcf5c' }}>{r.rating ?? '?'}★</span>
                        {' · '}
                        <span style={{ color: r.replied ? '#7cf0c5' : '#ffd27a' }}>{r.replied ? 'Replied' : 'No reply'}</span>
                        {r.text ? ` — “${r.text}${r.text.length >= 220 ? '…' : ''}”` : ''}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className={s.card} style={{ marginTop: 18 }}>
        <div className={s.storyk}>Local Link &amp; Authority Playbook</div>
        <div style={{ fontSize: 13, color: '#9aa5c6', marginBottom: 14 }}>
          Recommended link-building plays for a {category} business in {area}
          {weakWhere ? <>, focused on the zones where you&apos;re weakest — <b style={{ color: '#ffd27a' }}>{weakWhere}</b></> : null}.
          These are general recommendations to research, not verified opportunities.
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
          {[
            { t: `${town} Chamber of Commerce`, tag: 'High Geo-Trust', c: '#7cf0c5', d: `A member listing on the ${town} (or county) Chamber of Commerce site gives you an official, local, hard-to-fake link.` },
            { t: 'Youth Sports & Community Events', tag: 'Local .org Links', c: '#7aa8ff', d: `Sponsor a youth league, school booster club or charity 5K${weakWhere ? ` based ${weakWhere} of your center` : ''}. These sponsor pages link out from local .org/.edu sites.` },
            { t: `${biz.category || 'Industry'} Supplier Locators`, tag: 'Industry Authority', c: '#ffd27a', d: `Ask the brands you install or use for a listing in their "find a pro / dealer" locator. These links tie you to the ${category} category.` },
            { t: 'BBB, Trade Groups & BNI', tag: 'NAP Anchor', c: '#cfd6ea', d: 'BBB, regional trade associations and networking chapters keep your name, address and phone (NAP) consistent across the web.' },
          ].map((x) => (
            <div key={x.t} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid #1a2240', borderRadius: 12, padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, gap: 8 }}>
                <b style={{ color: '#fff', fontSize: 14 }}>{x.t}</b>
                <span className={s.cat} style={{ borderColor: x.c, color: x.c }}>{x.tag}</span>
              </div>
              <div style={{ fontSize: 12, color: '#8f9abb', lineHeight: 1.5 }}>{x.d}</div>
            </div>
          ))}
        </div>
        {zoneRivals.length > 0 && (
          <div style={{ marginTop: 14 }}>
            <div className={s.label} style={{ marginBottom: 6 }}>Study who links to the rivals winning your weak zones</div>
            <div className={s.cats}>
              {zoneRivals.map((c: any) => (
                <a key={c.cid} className={s.cat} href={c.website} target="_blank" rel="noreferrer noopener">{c.title} · #1 {c.region} ↗</a>
              ))}
            </div>
          </div>
        )}
        {!readOnly && (
          <div className={s.noPrint} style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid #1a2240' }}>
            {bl.state === 'idle' && (
              <button type="button" className={s.ghost} onClick={loadBacklinks}>
                Load competitor backlink gap
              </button>
            )}
            {bl.state === 'busy' && (
              <div className={s.loader}><div className={s.spin} />Auditing referring domains for you &amp; top rivals…</div>
            )}
            {bl.state === 'err' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span className={s.muted} style={{ color: '#ff9b9b' }}>{bl.err}</span>
                <button type="button" className={s.ghost} onClick={loadBacklinks}>Retry</button>
              </div>
            )}
          </div>
        )}
        {bl.state === 'ready' && bl.data && (
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid #1a2240' }}>
            <div className={s.label} style={{ marginBottom: 8 }}>Live Backlink Gap Analysis</div>
            <div className={s.cats} style={{ marginBottom: 10 }}>
              <span className={s.cat} style={{ borderColor: '#7cf0c5', color: '#7cf0c5' }}>
                {bl.data.yourDomain ? `${bl.data.yourDomain}: ${bl.data.yourCount} ref domains` : 'No website on your profile'}
              </span>
              {bl.data.rivals?.map((r: any) => (
                <span key={r.domain} className={s.cat}>
                  {r.title} ({r.domain}): {r.count} ref domains
                </span>
              ))}
            </div>
            {bl.data.gap?.length > 0 ? (
              <table className={s.table}>
                <thead>
                  <tr>
                    <th>Referring domain</th>
                    <th>Domain rank</th>
                    <th>Rivals linked</th>
                    <th>Source</th>
                  </tr>
                </thead>
                <tbody>
                  {bl.data.gap.map((g: any) => (
                    <tr key={g.domain}>
                      <td><b>{g.domain}</b>{g.dofollow === false ? <span className={s.muted}> (nofollow)</span> : null}</td>
                      <td>{g.rank ?? '—'}</td>
                      <td>{g.rivals.join(', ')}</td>
                      <td>
                        {g.url ? (
                          <a href={g.url} target="_blank" rel="noreferrer noopener" style={{ color: '#7aa8ff' }}>View ↗</a>
                        ) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className={s.muted}>No competitor-only referring domains found in the top 100 sample.</div>
            )}
          </div>
        )}
        <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 10, background: 'rgba(124,240,197,0.05)', border: '1px solid rgba(124,240,197,0.15)', fontSize: 12, color: '#7cf0c5' }}>
          💡 <b>Strategy:</b> 2–3 links from organizations based in your red and amber zones is usually the fastest way to push your top-3 radius outward.
        </div>
      </div>

      <div className={`${s.printOnly} ${s.card}`} style={{ marginTop: 18 }}>
        <div className={s.storyk}>Next steps with BrainyPro</div>
        <p className={s.story} style={{ margin: '0 0 8px' }}>
          Want to turn the amber and red zones on this map green? We&apos;ll walk you through a prioritized plan —
          categories, reviews, and local links — built around the gaps in this report.
        </p>
        <p style={{ margin: 0, fontSize: 14 }}><b>hello@brainyprolocal.com</b> · brainyprolocal.com</p>
      </div>

      {profile && (
        <div className={s.modalBg} onClick={() => setProfile(null)}>
          <div className={`${s.card} ${s.modal}`} onClick={(e) => e.stopPropagation()}>
            <div className={s.storyk}>Competitor profile</div>
            <div className={s.bizname}>{profile.title}</div>
            <div style={{ margin: '8px 0' }}><Stars v={profile.rating} /> {profile.reviewCount !== undefined && <span className={s.muted}>· {profile.reviewCount} reviews</span>}</div>
            <div className={s.cats}>{[profile.category, ...(profile.additionalCategories || [])].filter(Boolean).map((k: string) => <span key={k} className={s.cat}>{k}</span>)}</div>
            {profile.address && <p className={s.muted}>{profile.address}</p>}
            {profile.phone && <p className={s.muted}>{profile.phone}</p>}
            <p className={s.muted}>
              {profile.wins ? `Holds #1 at ${profile.wins} point${profile.wins > 1 ? 's' : ''} — ${profile.region}.` : 'No #1 spots on this grid.'}
              {profile.top3 != null && ` Top 3 at ${profile.top3} points (ATRP ${profile.atrp}).`}
            </p>
            {topics(profile.placeTopics, 8).length > 0 && (
              <div style={{ margin: '10px 0' }}>
                <div className={s.label} style={{ marginBottom: 4 }}>Top Review Mentions</div>
                <div className={s.cats}>
                  {topics(profile.placeTopics, 8).map(([topic, weight]) => (
                    <span key={topic} className={s.cat}>{topic} ({String(weight)})</span>
                  ))}
                </div>
              </div>
            )}
            <div className={s.row}>
              {profile.website && <a className={s.ghost} href={profile.website} target="_blank" rel="noreferrer noopener">Website ↗</a>}
              <a className={s.ghost} href={profile.url || `https://maps.google.com/?cid=${profile.cid}`} target="_blank" rel="noreferrer noopener">Google Maps ↗</a>
              <button className={s.ghost} onClick={() => setProfile(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
