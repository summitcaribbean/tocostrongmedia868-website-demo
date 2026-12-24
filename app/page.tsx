import { events } from '@/content/events';
import { ContactSheet } from '@/components/home/contact-sheet';
import { Hero } from '@/components/home/hero';
import { Intro } from '@/components/home/intro';
import { Journey } from '@/components/home/journey';
import { Viewfinder } from '@/components/home/viewfinder';
import { WhatWeDo } from '@/components/home/what-we-do';
import { ReelRing } from '@/components/reel-ring';
import { External } from '@/components/ui';

// Rebuilt daily so sailings drop off the list once they have gone.
export const revalidate = 86400;

export default function Home() {
  const today = new Date().toISOString().slice(0, 10);
  const coming = events.filter(({ promotion }) => promotion && promotion.date >= today).sort((a, b) => a.promotion!.date.localeCompare(b.promotion!.date));
  const day = new Intl.DateTimeFormat('en-TT', { day: 'numeric', month: 'short', timeZone: 'UTC' });

  return <>
    <Intro />
    <div id="home-content">
      <Hero />
      <WhatWeDo />
      <Viewfinder />
      <Journey />
      <ContactSheet />
      <section className="home-reels" aria-labelledby="reels-title">
        <h2 id="reels-title" className="sr-only">Reels</h2>
        <ReelRing />
        {!!coming.length && <div className="wrap coming">
          <h3>Next sailings on the feed</h3>
          <ul>{coming.map(({ slug, title, promotion }) => <li key={slug}>
            <time dateTime={promotion!.date} className="face">{day.format(new Date(promotion!.date))}</time>
            <p><b>{title}</b>{promotion!.venue}</p>
            <External href={promotion!.listing}>Organiser’s tickets</External></li>)}</ul>
        </div>}
      </section>
    </div>
  </>;
}
