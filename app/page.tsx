import { events } from '@/content/events';
import { Board } from '@/components/board';
import { ContactSheet } from '@/components/home/contact-sheet';
import { Hero } from '@/components/home/hero';
import { Intro } from '@/components/home/intro';
import { Journey } from '@/components/home/journey';
import { ReelWall } from '@/components/reel-wall';
import { ButtonLink, Closer, External } from '@/components/ui';

// Rebuilt daily so sailings drop off the list once they have gone.
export const revalidate = 86400;

export default function Home() {
  const today = new Date().toISOString().slice(0, 10);
  const coming = events.filter(({ promotion }) => promotion && promotion.date >= today).sort((a, b) => a.promotion!.date.localeCompare(b.promotion!.date));
  const day = new Intl.DateTimeFormat('en-TT', { day: 'numeric', timeZone: 'UTC' });
  const month = new Intl.DateTimeFormat('en-TT', { month: 'long', year: 'numeric', timeZone: 'UTC' });

  return <>
    <Intro />
    <div id="home-content">
      <Hero />
      <Journey />
      <ContactSheet />
      <section className="reels-home" aria-labelledby="reels-title">
        <header className="wrap split-head"><Board name="reels" id="reels-title" />
          <ButtonLink tone="line" href="/videos">Go to the reels</ButtonLink></header>
        <ReelWall />
      </section>
      {!!coming.length && <section className="wrap coming" aria-labelledby="coming-title">
        <div><h2 id="coming-title" className="face">Coming up on the water</h2>
          <p>Sailings promoted on the Toco Strong feed. The organisers run the events and sell the tickets.</p></div>
        <ul>{coming.map(({ slug, title, promotion }) => <li key={slug}>
          <time dateTime={promotion!.date}><b className="face">{day.format(new Date(promotion!.date))}</b>{month.format(new Date(promotion!.date))}</time>
          <div><h3 className="face">{title}</h3><p>{promotion!.venue}</p></div>
          <External href={promotion!.listing}>Organiser’s listing</External>
        </li>)}</ul>
      </section>}
      <Closer />
    </div>
  </>;
}
