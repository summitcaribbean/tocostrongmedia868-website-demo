import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { ArrowLeft, Play } from 'lucide-react';
import { albumEvents } from '@/content/events';
import { Board, type BoardName } from '@/components/board';
import { PhotoGallery } from '@/components/gallery';
import { Picture } from '@/components/picture';
import { Closer, External } from '@/components/ui';

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => albumEvents.find((event) => event.slug === slug);

export function generateStaticParams() { return albumEvents.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = find((await params).slug);
  if (!event) notFound();
  return { title: event.title, description: event.story };
}

export default async function EventPage({ params }: Props) {
  const event = find((await params).slug);
  if (!event?.album) notFound();
  const { photos } = event.album;
  const next = albumEvents[(albumEvents.indexOf(event) + 1) % albumEvents.length];
  const facts = [['Event', event.category], ['Where', event.location], ['When', event.when], ['Published by', photos[0].publisher]].filter(([, value]) => value);

  return <>
    <header className={'event-head ink-' + event.ink} style={{ '--field': event.field } as CSSProperties}>
      <div className="event-lead" data-frame-target={event.slug}><Picture still={event.lead} sizes="(max-width: 899px) 100vw, 50vw" preload /></div>
      <div className="wrap event-intro">
        <Link href="/work" className="text-link"><ArrowLeft size={17} /> All coverage</Link>
        <Board name={event.slug as BoardName} as="h1" />
        <p>{event.story}</p>
        <dl>{facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </header>
    <section className="wrap event-prints" aria-labelledby="prints-title">
      <h2 id="prints-title" className="sr-only">Photographs</h2>
      <PhotoGallery photos={photos} title={event.title} />
    </section>
    {event.reel && <section className="event-reel wrap" aria-labelledby="event-reel-title">
      <Link href={'/videos/' + event.slug} className="event-reel-cover" aria-label={'Open the ' + event.title + ' reel'}><Picture still={event.reel.poster} sizes="(max-width: 899px) 70vw, 30vw" decorative /></Link>
      <div><h2 id="event-reel-title" className="face">It moves, too</h2><p>{event.reel.description} The footage plays on Instagram.</p>
        <External href={event.reel.poster.source} tone="gold"><Play size={16} fill="currentColor" aria-hidden="true" /> Watch on Instagram</External></div>
    </section>}
    <Link href={next.href} className={'next-event ink-' + next.ink} style={{ '--field': next.field } as CSSProperties}>
      <span className="wrap"><small>Next event</small><Board name={next.slug as BoardName} as="span" /></span>
      <span className="next-picture" data-frame={next.slug}><Picture still={next.lead} sizes="(max-width: 899px) 60vw, 40vw" decorative /></span>
    </Link>
    <Closer service="photography" />
  </>;
}
