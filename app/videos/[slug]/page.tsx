import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Screening } from '@/components/screening';
import { reelEvents } from '@/content/events';

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => reelEvents.find((event) => event.slug === slug);

export function generateStaticParams() { return reelEvents.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = find((await params).slug);
  if (!event) notFound();
  return { title: event.title + ' reel', description: event.summary };
}

export default async function ReelPage({ params }: Props) {
  const event = find((await params).slug);
  if (!event) notFound();
  return <Screening initial={event.slug} />;
}
