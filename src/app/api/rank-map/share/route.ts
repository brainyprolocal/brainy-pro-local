import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'crypto';
import { cacheSet, DAY } from '@/lib/cache';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const H = { 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Cache-Control': 'no-store' };
const SHARE_TTL = 90 * DAY;

/** Saves a finished scan as a read-only client report (behind Basic Auth; the viewing page is public). */
export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400, headers: H });
  }
  const r = body?.report;
  if (!r || r.status !== 'ready' || !r.biz || !Array.isArray(r.cells)) {
    return NextResponse.json({ error: 'Run a scan first' }, { status: 400, headers: H });
  }
  // Keep only what the report renders; drop internal fields (history, candidates, cache info).
  const report = {
    status: 'ready',
    biz: r.biz,
    keyword: r.keyword,
    device: r.device,
    gridSize: r.gridSize,
    spacingKm: r.spacingKm,
    center: r.center,
    storefront: r.storefront,
    scannedAt: r.scannedAt,
    searchedNear: r.searchedNear,
    summary: r.summary,
    cells: r.cells,
    hasFullResults: r.hasFullResults,
    categoryAudit: r.categoryAudit,
    you: r.you,
    competitors: r.competitors,
    story: r.story,
    sharedAt: new Date().toISOString(),
  };
  const id = randomBytes(9).toString('base64url');
  await cacheSet(`rm:share:${id}`, report, SHARE_TTL);
  return NextResponse.json({ id, expiresInDays: 90 }, { headers: H });
}
