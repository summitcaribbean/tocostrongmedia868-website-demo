import Link from 'next/link';
import type { CSSProperties } from 'react';
import { albumEvents, reelEvents } from '@/content/events';
import { Picture } from './picture';
import { ReelRing } from './reel-ring';
import { ButtonLink } from './ui';

export function Screening({ initial }: { initial?: string }) {
  const stills = [...albumEvents.flatMap((event) => event.album!.photos.slice(0, 2)), ...reelEvents.map((event) => event.reel!.poster)];
  const rows = [stills.filter((_, index) => index % 2 === 0), stills.filter((_, index) => index % 2)];
  return <>
    <div className="screening"><h1 className="wrap screening-title face">Reels</h1><ReelRing initial={initial} syncPath heading="h2" /></div>
    <section className="spools" aria-labelledby="spools-title">
      <div className="spool-rows" aria-hidden="true">{rows.map((row, order) => <div key={order} className={'spool spool-' + order}>{row.map((still) =>
        <span key={still.src}><Picture still={still} sizes="(max-width: 899px) 34vw, 17vw" decorative /></span>)}</div>)}</div>
      <div className="wrap spools-copy"><h2 id="spools-title" className="face">Every frame is a reason to come back</h2>
        <p>A good reel does more than remember the night. It shows people what they missed, gives sponsors something to share and starts selling the next date.</p>
        <div className="row"><ButtonLink href="/inquire?service=videography">Request a reel</ButtonLink><Link href="/services#videography" className="text-link">How videography works</Link></div></div>
    </section>
    <section className="wrap reel-list" aria-labelledby="reel-list-title"><h2 id="reel-list-title" className="face">All reels</h2>
      <ul>{reelEvents.map((event) => <li key={event.slug} style={{ '--field': event.field } as CSSProperties}><Link href={'/videos/' + event.slug}>
        <span className="reel-thumb"><Picture still={event.reel!.poster} sizes="120px" decorative /></span><strong className="face">{event.title}</strong><span>{event.category}</span><span>{event.reel!.poster.publisher}</span></Link></li>)}</ul></section>
  </>;
}
