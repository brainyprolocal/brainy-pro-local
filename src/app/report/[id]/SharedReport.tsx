'use client';

import Link from 'next/link';
import s from '@/app/hub/private/rank-map/rankmap.module.css';
import RankReport, { Stars } from '@/app/hub/private/rank-map/RankReport';

export default function SharedReport({ data }: { data: any }) {
  const biz = data.biz;
  const size = data.gridSize;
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
            <span className={s.toolTag}>Local Visibility Report</span>
          </div>
          <div className={s.topRight}>
            <Link href="/" className={s.siteLink}><span>brainyprolocal.com</span><span style={{ fontSize: 11 }}>↗</span></Link>
          </div>
        </header>

        <div className={s.printOnly}>
          <div className={s.printCover}>
            <img src="/brand/logo-full-blue.svg" alt="brainy pro" className={s.printLogo} />
            <div className={s.printMeta}>
              <div>Local Visibility Report · Prepared for <b>{biz.title}</b></div>
              <div>Prepared by BrainyPro · {new Date(data.scannedAt || data.sharedAt).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' })}</div>
            </div>
          </div>
        </div>

        <div className={s.heroSection}>
          <h1 className={s.h1}>
            Where does <span className={s.h1Highlight}>{biz.title}</span> actually show up?
          </h1>
          <p className={s.sub}>
            Google Maps rankings for “<strong style={{ color: '#fff' }}>{data.keyword}</strong>” · {data.device === 'desktop' ? 'desktop' : 'mobile'} · {size}×{size} grid @ {data.spacingKm} km · centered on {data.center?.label}
          </p>
          <div className={s.bizline}>
            <span className={s.bizname}>{biz.title}</span>
            <Stars v={biz.rating} />
            {biz.reviewCount !== undefined && <span className={s.muted}>{biz.reviewCount} reviews</span>}
            {biz.category && <span className={s.cat}>{biz.category}</span>}
            {biz.address && <span className={s.muted}>{biz.address}</span>}
          </div>
        </div>

        <RankReport data={data} readOnly />

        <div className={`${s.card} ${s.noPrint}`} style={{ marginTop: 18 }}>
          <div className={s.storyk}>Next steps with BrainyPro</div>
          <p className={s.story} style={{ margin: '0 0 8px' }}>
            Want to turn the amber and red zones on this map green? We&apos;ll walk you through a prioritized plan —
            categories, reviews, and local links — built around the gaps in this report.
          </p>
          <p style={{ margin: 0, fontSize: 14 }}>
            <a href="mailto:hello@brainyprolocal.com" style={{ color: '#7cf0c5' }}><b>hello@brainyprolocal.com</b></a> · brainyprolocal.com
          </p>
        </div>
      </div>
    </div>
  );
}
