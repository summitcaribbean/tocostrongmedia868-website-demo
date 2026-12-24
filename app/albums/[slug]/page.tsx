import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { ArrowLeft } from 'lucide-react';
import { albumEvents, events, mediaSummary } from '@/content/events';
import type { Still } from '@/content/media';
import { Board, type BoardName } from '@/components/board';
import { PhotoGallery } from '@/components/gallery';
import { Picture } from '@/components/picture';
import { ButtonLink, External } from '@/components/ui';

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => albumEvents.find((event) => event.slug === slug);

/** Each event opens with its own composition. New events fall back to 'portrait'. */
const openings: Record<string, 'jewel' | 'procession' | 'mud' | 'double'> = {
  'carnival-sunday': 'jewel', 'beach-to-beach': 'procession', 'wicked-jab': 'mud', 'san-fernando-city-week': 'double',
};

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
  const opening = openings[event.slug] ?? 'portrait';
  const rest = photos.filter((photo) => photo !== event.lead);
  const plates: Still[] = opening === 'procession' ? [rest[0], event.lead, rest[2], rest[3]] : (opening as string) === 'portrait' ? [event.lead] : [event.lead, rest[0]];
  const at = events.indexOf(event);
  const related = [1, 2, 3].map((step) => events[(at + step) % events.length]);
  const facts = [event.category, event.location, event.when].filter(Boolean).join(', ');

  return <>
    <header className={'opening opening-' + opening + ' ink-' + event.ink} style={{ '--field': event.field, '--photo': 'url(' + (rest[0] ?? event.lead).src + ')' } as CSSProperties}>
      <div className="opening-plates">{plates.map((still, order) => <div key={still.src} data-frame-target={still === event.lead ? event.slug : undefined} style={{ '--i': order } as CSSProperties}>
        <Picture still={still} sizes="(max-width: 899px) 100vw, 52vw" preload={still === event.lead} eager decorative={still !== event.lead} /></div>)}</div>
      <div className="wrap opening-copy">
        <Link href="/work" className="text-link opening-back"><ArrowLeft size={17} /> All coverage</Link>
        <Board name={event.slug as BoardName} as="h1" />
        <div className="opening-story"><p>{event.story}</p><p>{facts}. {mediaSummary(event)}, published by {photos[0].publisher}.</p></div>
      </div>
    </header>
    <section className="wrap event-prints" aria-labelledby="prints-title">
      <h2 id="prints-title" className="sr-only">Photographs</h2>
      <PhotoGallery photos={photos} title={event.title} />
    </section>
    {event.reel && <section className="event-reel wrap" aria-labelledby="event-reel-title">
      <div className="event-reel-strip" aria-hidden="true">{[0, 1, 2].map((cut) => <div key={cut} className={'cut-' + cut}
        style={{ '--fx': event.reel!.poster.focus[0] * 100 + '%', '--fy': event.reel!.poster.focus[1] * 100 + '%' } as CSSProperties}><Picture still={event.reel!.poster} sizes="(max-width: 899px) 32vw, 20vw" decorative /></div>)}</div>
      <div><h2 id="event-reel-title" className="face">The reel from {event.title}</h2><p>{event.reel.description}</p>
        <div className="row"><External href={event.reel.poster.source} tone="gold">Watch on Instagram</External><Link href={'/videos/' + event.slug} className="text-link">See all reels</Link></div></div>
    </section>}
    <section className="related" aria-labelledby="related-title">
      <div className="wrap related-head"><h2 id="related-title" className="face">More from the road</h2><ButtonLink tone="line" href="/work">All coverage</ButtonLink></div>
      <div className="related-row">{related.map((entry) => <Link key={entry.slug} href={entry.href}>
        <span data-frame={entry.slug}><Picture still={entry.lead} sizes="(max-width: 899px) 70vw, 36vw" decorative /></span><strong className="face">{entry.title}</strong></Link>)}</div>
    </section>
  </>;
}
