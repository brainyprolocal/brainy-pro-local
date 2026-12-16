import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cacheGet } from '@/lib/cache';
import SharedReport from './SharedReport';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Local Visibility Report · BrainyPro',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[A-Za-z0-9_-]{8,32}$/.test(id)) notFound();
  const data = await cacheGet<any>(`rm:share:${id}`);
  if (!data) notFound();
  return <SharedReport data={data} />;
}
