import Link from 'next/link';
import { ArrowDown, ArrowUpRight, CalendarDays } from 'lucide-react';
import { albums, reels } from '@/content/media';
import { chapters, eventBulletins, frames } from '@/content/editorial';
import { AlbumCard, ContactFinale, ExternalSource, StillImage } from '@/components/presentation';
import { Entrance } from '@/components/entrance';
import { CoverPrints } from '@/components/cover-prints';
import { Exhibition } from '@/components/exhibition';
import { BehindFrame } from '@/components/behind-frame';
import { PhotoMontage, ScreeningRoom } from '@/components/screening-room';

export default function Home() {
  const prints = [
    { still: albums[3].photos[0], href: '/albums/san-fernando-city-week', caption: 'City Week J’ouvert' },
    { still: albums[1].photos[3], href: '/albums/beach-to-beach', caption: 'Beach to Beach, Tobago' },
    { still: albums[0].photos[0], href: '/albums/carnival-sunday', caption: 'Carnival Sunday' },
  ];
  const day = new Intl.DateTimeFormat('en-TT', { dateStyle: 'medium', timeZone: 'UTC' });

  return <>
    <Entrance frames={[albums[2].photos[2], albums[1].photos[2], reels[0].poster]} />
    <section className="editorial-cover" aria-labelledby="home-title">
      <div className="shell">
        <div className="cover-mast"><span>Trinidad & Tobago</span><span>Photography & videography</span></div>
        <h1 id="home-title" tabIndex={-1}><span>The road</span> <em>lives on.</em></h1>
        <CoverPrints prints={prints} />
        <div className="cover-bottom">
          <p>From mas on the road to the crowd at the lime. Event photography and videography across Trinidad & Tobago.</p>
          <div className="action-row">
            <a href="#coverage" className="button button-accent">Explore the coverage <ArrowDown size={17} /></a>
            <Link href="/inquire" className="button button-ghost">Book media coverage <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </div>
    </section>
    <Exhibition chapters={chapters} />
    <section className="home-contact-sheet" aria-labelledby="home-albums"><div className="shell">
      <header className="spread-heading"><div><p className="eyebrow">The photo archive</p><h2 id="home-albums">Were you <em>there?</em></h2></div>
        <Link className="button button-ghost" href="/albums">Browse all albums <ArrowUpRight size={18} /></Link></header>
      <div className="contact-sheet home-sheet"><AlbumCard album={albums[3]} /><AlbumCard album={albums[2]} /><AlbumCard album={albums[1]} /></div>
    </div></section>
    <section className="event-feature" aria-labelledby="featured-event-title">
      <div className="shell event-feature-shell">
        <div className="event-portrait"><StillImage still={albums[1].photos[0]} sizes="(max-width: 750px) 88vw, 47vw" />
          <ExternalSource href={albums[1].photos[0].source}>{albums[1].photos[0].publisher}</ExternalSource></div>
        <div className="event-copy"><p className="eyebrow">Featured event / Tobago Carnival 2026</p>
          <h2 id="featured-event-title">Beach<br /> <em>to Beach.</em></h2>
          <p className="event-location"><CalendarDays size={18} aria-hidden="true" /> 2 November 2026 · Store Bay to Pigeon Point</p>
          <p>Monday wear took over Tobago’s coast. Follow the procession in five photographs from two Instagram carousels.</p>
          <div className="action-row"><Link href="/albums/beach-to-beach" className="button button-accent">Open the photo album <ArrowUpRight size={18} /></Link>
            <ExternalSource href="https://www.welcometobago.com/event/monday-wear-parade-beach-to-beach/">Event listing</ExternalSource></div>
        </div>
      </div>
    </section>
    <ScreeningRoom reels={reels.slice(0, 4)} compact />
    <div className="montage-bar"><div className="shell"><span>Photographs from Carnival and J’ouvert</span>
      <PhotoMontage frames={frames.map(({ still }) => still)} /></div></div>
    <BehindFrame />
    <section className="events-bulletin shell" aria-labelledby="from-feed">
      <div><p className="eyebrow">Event promotions shared on Instagram</p><h2 id="from-feed">From the <em>feed.</em></h2></div>
      <ul>{eventBulletins.map((event) => <li key={event.href}><div>
        <time dateTime={event.date}>{day.format(new Date(event.date))}</time><h3>{event.title}</h3><p>{event.location}</p>
      </div><div><Link href={event.href} className="text-link">Promotion <ArrowUpRight size={16} /></Link>
        <ExternalSource href={event.listing}>Promoter listing</ExternalSource></div></li>)}</ul>
    </section>
    <ContactFinale />
  </>;
}
