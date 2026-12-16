'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import s from './rankmap.module.css';
import RankReport, { Stars, getDisplayArea } from './RankReport';

/** Quick picks (MD + Northern VA). Any US address, city, or ZIP can be typed instead. */
const QUICK = [
  'Columbia, MD', 'Baltimore, MD', 'Rockville, MD', 'Bethesda, MD', 'Annapolis, MD', 'Frederick, MD',
  'Salisbury, MD', 'Hagerstown, MD', 'Washington, DC', 'Arlington, VA', 'Fairfax, VA', 'Ashburn, VA', 'Manassas, VA',
];
const SPACINGS = [0.5, 1, 2, 3, 5, 8];
const DEFAULT_SPACING: Record<number, number> = { 3: 2, 5: 5 };

type Data = any;

export default function RankMapClient() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('Columbia, MD');
  const [grid, setGrid] = useState<number>(5);
  const [spacing, setSpacing] = useState<number>(5);
  const [centerAddress, setCenterAddress] = useState('');
  const [freeKw, setFreeKw] = useState('');
  const [device, setDevice] = useState<'mobile' | 'desktop'>('mobile');
  const [share, setShare] = useState<{ state: 'idle' | 'busy' | 'done' | 'err'; url?: string }>({ state: 'idle' });
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState<{ q: string; near?: string } | null>(null);
  const [credits, setCredits] = useState<{ credits: number | null; plan?: string } | null>(null);
  const [vols, setVols] = useState<{ cid: string; map: Record<string, number | null>; loc: string | null } | null>(null);
  const volCid = useRef<string | null>(null);
  const retry = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seq = useRef(0);
  const MAX_POLLS = 10; // ~10 minutes of "processing" before we give up

  useEffect(() => () => { if (retry.current) clearTimeout(retry.current); }, []);

  useEffect(() => {
    fetch('/api/rank-map/insights')
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (j) setCredits(j); })
      .catch(() => {});
  }, []);

  const activeCid = data?.biz?.cid || null;
  useEffect(() => {
    if (!activeCid) {
      volCid.current = null;
      return;
    }
    if (volCid.current === activeCid) return;
    const allKws = [...new Set([...(data?.history || []), ...(data?.chips || [])])].slice(0, 25);
    if (!allKws.length) return;
    volCid.current = activeCid;
    const area = getDisplayArea(data.biz, data.searchedNear);
    const city = area && area !== 'your target service area' ? area : location.trim();
    fetch('/api/rank-map/insights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'volumes', keywords: allKws, city }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!j?.volumes) return;
        const map: Record<string, number | null> = {};
        for (const v of j.volumes) map[v.keyword] = v.volume;
        setVols({ cid: activeCid, map, loc: j.locationName || null });
      })
      .catch(() => {});
  }, [activeCid, data, location]);

  async function call(payload: any, msg: string, attempt = 0) {
    if (retry.current) clearTimeout(retry.current);
    const mine = ++seq.current; // only the latest request may update the screen
    setLoading(msg);
    setError(null);
    setNotFound(null);
    try {
      const res = await fetch('/api/rank-map/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const text = await res.text();
      let j: any;
      try {
        j = JSON.parse(text);
      } catch {
        if (mine !== seq.current) return;
        throw new Error(
          res.status === 504 || /timed? ?out|FUNCTION_INVOCATION_TIMEOUT|An error occurred/i.test(text)
            ? 'That lookup took too long. Please try again — anything already found is saved, so the retry is faster.'
            : `Something went wrong on the server (${res.status}). Please try again.`,
        );
      }
      if (mine !== seq.current) return;
      if (!res.ok) throw new Error(j.error || `Request failed (${res.status})`);
      if (j.notFound) {
        setNotFound({ q: j.query, near: j.searchedNear });
        setData(null);
        setLoading(null);
        return;
      }
      setData(j);
      setShare({ state: 'idle' });
      if (j.status === 'processing') {
        if (attempt >= MAX_POLLS) {
          setLoading(null);
          setError('Google is taking unusually long to scan this grid. Try the same keyword again in a few minutes — it will not cost extra credits.');
          return;
        }
        const pts = (payload.grid || 5) ** 2;
        setLoading(`Google is being scanned at ${pts} points… checking back in ~60s (no extra credits).`);
        retry.current = setTimeout(() => call(payload, 'Collecting grid results…', attempt + 1), (j.retryAfterSec || 60) * 1000);
        return;
      }
      setLoading(null);
    } catch (e: any) {
      if (mine !== seq.current) return;
      setError(e.message);
      setLoading(null);
    }
  }

  function resolve(e?: React.FormEvent) {
    e?.preventDefault();
    if (!query.trim()) return;
    if (!location.trim()) return setError('Enter an address, city, or ZIP to search near.');
    setData(null);
    call({ business: query.trim(), location: location.trim() }, 'Finding that business on Google…');
  }

  function runKeyword(kw: string, fresh = false) {
    if (!data?.biz || !kw.trim()) return;
    call(
      { business: data.biz.title, cid: data.biz.cid, location: location.trim(), keyword: kw.trim(), grid, spacingKm: spacing, device, centerAddress: centerAddress.trim(), fresh },
      fresh ? `Running a fresh scan of “${kw.trim()}”…` : `Mapping “${kw.trim()}” across ${grid * grid} points (${device})…`,
    );
  }

  async function createShare() {
    setShare({ state: 'busy' });
    try {
      const res = await fetch('/api/rank-map/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ report: data }),
      });
      const j = await res.json();
      if (!res.ok || !j.id) throw new Error(j.error || 'Share failed');
      const url = `${window.location.origin}/report/${j.id}`;
      setShare({ state: 'done', url });
      navigator.clipboard?.writeText(url).catch(() => {});
    } catch {
      setShare({ state: 'err' });
    }
  }

  function pickGrid(n: number) {
    setGrid(n);
    setSpacing(DEFAULT_SPACING[n]);
  }

  const volMap = vols && vols.cid === activeCid ? vols.map : {};
  const volLoc = vols && vols.cid === activeCid ? vols.loc : null;
  const biz = data?.biz;
  const ready = data?.status === 'ready';
  const size: number = data?.gridSize || grid;
  const history: string[] = data?.history || [];
  const chips: string[] = (data?.chips || []).filter((c: string) => !history.includes(c));
  const settingsChanged =
    ready && (data.gridSize !== grid || data.spacingKm !== spacing || (data.device || 'mobile') !== device || (data.center?.isStorefront ? '' : 'x') !== (centerAddress.trim() ? 'x' : ''));
  const shareBtn = (
    <>
      <button className={s.ghost} onClick={createShare} disabled={share.state === 'busy'}>
        {share.state === 'busy' ? 'Creating link…' : share.state === 'done' ? '✓ Link copied' : '🔗 Share report link'}
      </button>
      {share.state === 'done' && share.url && (
        <a className={s.linkBtn} href={share.url} target="_blank" rel="noreferrer noopener" style={{ wordBreak: 'break-all' }}>{share.url}</a>
      )}
      {share.state === 'err' && <span className={s.muted}>Couldn&apos;t create a link — try again.</span>}
    </>
  );

  return (
    <div className={s.root}>
      <div className={s.wrap}>
        <header className={`${s.top} ${s.noPrint}`}>
          <div className={s.brandGroup}>
            <Link href="/" className={s.logoLink} title="brainy pro local home">
              <div className={s.logoBox}>
                <img src="/brand/logo-icon-blue.svg" alt="brainy pro logo icon" className={s.logoImg} />
              </div>
              <span className={s.brandText}>brainy pro</span>
            </Link>
            <span className={s.brandDivider}>/</span>
            <span className={s.toolTag}>Local Rank Map</span>
          </div>

          <div className={s.topRight}>
            <Link href="/" className={s.siteLink}>
              <span>Main Website</span>
              <span style={{ fontSize: 11 }}>↗</span>
            </Link>
            {credits?.credits != null && (
              <div className={s.privateBadge} title={credits.plan ? `OpenSEO ${credits.plan} plan` : 'Remaining OpenSEO credits'}>
                <span className={s.beacon} style={{ background: '#7aa8ff', boxShadow: '0 0 8px #7aa8ff' }} />
                <span>{credits.credits.toLocaleString()} credits</span>
              </div>
            )}
            {data?.cacheBackend && (
              <div className={s.privateBadge} title={data.cacheBackend === 'redis'
                ? 'Scans are saved for 24h — repeat views are free.'
                : 'No Upstash/KV connected — repeat views may cost credits and keyword history may reset.'}>
                <span className={s.beacon} style={data.cacheBackend === 'redis' ? undefined : { background: '#f0a623', boxShadow: '0 0 8px #f0a623' }} />
                <span>Cache {data.cacheBackend === 'redis' ? 'on' : 'off'}</span>
              </div>
            )}
            <div className={s.privateBadge}>
              <span className={s.beacon} />
              <span>Agency Internal</span>
            </div>
          </div>
        </header>

        {/* Print-only cover line */}
        <div className={s.printOnly}>
          <div className={s.printCover}>
            <img src="/brand/logo-full-blue.svg" alt="brainy pro" className={s.printLogo} />
            <div className={s.printMeta}>
              <div>Local Visibility Report{biz?.title ? <> · Prepared for <b>{biz.title}</b></> : null}</div>
              <div>Prepared by BrainyPro · {new Date(data?.scannedAt || Date.now()).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' })}</div>
            </div>
          </div>
        </div>

        <div className={s.heroSection}>
          <div className={`${s.eyebrow} ${s.noPrint}`}>
            <span className={s.radarDot} />
            <span>Local SEO Intelligence & Visibility Map</span>
          </div>

          <h1 className={s.h1}>
            Where does <span className={s.h1Highlight}>{biz?.title || 'your business'}</span> actually show up?
          </h1>
          <p className={s.sub}>
            {ready
              ? <>Google Maps 3-Pack rankings for “<strong style={{ color: '#fff' }}>{data.keyword}</strong>” · {data.device === 'desktop' ? 'desktop' : 'mobile'} · {size}×{size} grid @ {data.spacingKm} km · centered on {data.center.label}</>
              : 'Street-by-street Google Maps pack rankings around any local business.'}
          </p>
        </div>

        <div className={`${s.card} ${s.noPrint}`}>
          <form className={s.search} onSubmit={resolve}>
            <input className={s.input} value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder='Business name — or paste its Google Maps link' />
            <input className={s.input} style={{ maxWidth: 300 }} list="rm-quick" value={location}
              onChange={(e) => setLocation(e.target.value)} placeholder="Near: address, city, or ZIP" />
            <datalist id="rm-quick">{QUICK.map((q) => <option key={q} value={q} />)}</datalist>
            <button className={s.btn} disabled={!!loading && !data}>Find business</button>
          </form>

          {biz && (
            <>
              <div className={s.bizline}>
                <span className={s.bizname}>{biz.title}</span>
                <Stars v={biz.rating} />
                {biz.reviewCount !== undefined && <span className={s.muted}>{biz.reviewCount} reviews</span>}
                {biz.category && <span className={s.cat}>{biz.category}</span>}
                {biz.isServiceArea && <span className={s.cat} style={{ borderColor: '#7aa8ff', color: '#7aa8ff' }}>Service Area Business</span>}
                {biz.address ? <span className={s.muted}>{biz.address}</span> : <span className={s.muted}>Address hidden (SAB)</span>}
              </div>
              {data.candidates?.length > 1 && !data.keyword && (
                <div className={s.row}>
                  <span className={s.label}>Not it?</span>
                  {data.candidates.slice(1).map((c: any) => (
                    <button key={c.cid} className={s.chip}
                      onClick={() => call({ business: c.title, cid: c.cid, location: location.trim() }, 'Loading profile…')}>
                      {c.title}
                    </button>
                  ))}
                </div>
              )}

              <div className={s.row}>
                <span className={s.label}>Scan</span>
                <div className={s.toggle}>
                  {[3, 5].map((n) => (
                    <button key={n} type="button" className={grid === n ? s.on : ''} onClick={() => pickGrid(n)}>{n}×{n}</button>
                  ))}
                </div>
                <div className={s.toggle}>
                  {(['mobile', 'desktop'] as const).map((d) => (
                    <button key={d} type="button" className={device === d ? s.on : ''} onClick={() => setDevice(d)}>{d === 'mobile' ? '📱 Mobile' : '🖥 Desktop'}</button>
                  ))}
                </div>
                <select className={s.select} style={{ padding: '7px 10px' }} value={spacing} onChange={(e) => setSpacing(Number(e.target.value))}>
                  {SPACINGS.map((k) => <option key={k} value={k}>{k} km apart</option>)}
                </select>
                <span className={s.muted}>covers ~{((grid - 1) * spacing).toFixed(1)} km across · {grid * grid} points</span>
                <input className={s.input} style={{ maxWidth: 320, padding: '8px 12px', fontSize: 13 }} value={centerAddress}
                  onChange={(e) => setCenterAddress(e.target.value)} placeholder="Center grid on… (optional — default: the business's Google pin)" />
                {settingsChanged && <button className={s.ghost} onClick={() => runKeyword(data.keyword)}>Re-run scan ↻</button>}
              </div>

              {history.length > 0 && (
                <div className={s.row}>
                  <span className={s.label}>Used before</span>
                  {history.map((k) => {
                    const v = volMap[k.toLowerCase()];
                    return (
                      <button key={k} className={`${s.chip} ${s.hist} ${data.keyword === k ? s.chipOn : ''}`} onClick={() => runKeyword(k)}
                        title={v != null ? `~${v.toLocaleString()} monthly searches${volLoc ? ` in ${volLoc.split(',')[0]}` : ''}` : undefined}>
                        ↺ {k}{v != null ? <span style={{ opacity: 0.65, fontSize: 11, marginLeft: 5 }}>{v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}/mo</span> : null}
                      </button>
                    );
                  })}
                </div>
              )}
              <div className={s.row}>
                <span className={s.label}>Keywords</span>
                {chips.map((k) => {
                  const v = volMap[k.toLowerCase()];
                  return (
                    <button key={k} className={`${s.chip} ${data.keyword === k ? s.chipOn : ''}`} onClick={() => runKeyword(k)}
                      title={v != null ? `~${v.toLocaleString()} monthly searches${volLoc ? ` in ${volLoc.split(',')[0]}` : ''}` : undefined}>
                      {k}{v != null ? <span style={{ opacity: 0.65, fontSize: 11, marginLeft: 5 }}>{v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}/mo</span> : null}
                    </button>
                  );
                })}
                {!chips.length && !history.length && <span className={s.muted}>No categories found — type a keyword.</span>}
              </div>
              <form className={s.row} onSubmit={(e) => { e.preventDefault(); runKeyword(freeKw); }}>
                <input className={s.input} style={{ maxWidth: 380 }} value={freeKw} onChange={(e) => setFreeKw(e.target.value)}
                  placeholder='Or any keyword — "deck cleaning", "power washing bethesda"' />
                <button className={s.ghost} disabled={!freeKw.trim()}>Map it</button>
              </form>
            </>
          )}
        </div>

        {notFound && (
          <div className={s.notice}>
            We couldn&apos;t find that business on Google — try the exact name, or confirm it has a Google Business Profile.
            <div style={{ marginTop: 8 }}>
              <b>Sure it&apos;s listed?</b> Open the business on Google Maps, tap <b>Share → Copy link</b>, and paste that link into the business box. That finds the exact listing every time.
            </div>
            <div className={s.muted} style={{ marginTop: 6 }}>Searched “{notFound.q}”{notFound.near ? ` near ${notFound.near}` : ''}.</div>
          </div>
        )}
        {error && <div className={`${s.notice} ${s.err}`}>{error}</div>}
        {loading && <div className={`${s.notice} ${s.noPrint}`}><div className={s.loader}><div className={s.spin} />{loading}</div></div>}

        {ready && (
          <RankReport
            key={`${data.biz.cid}-${data.keyword}-${data.scannedAt || ''}`}
            data={data}
            onRescan={() => runKeyword(data.keyword, true)}
            toolbar={shareBtn}
          />
        )}
      </div>

    </div>
  );
}
