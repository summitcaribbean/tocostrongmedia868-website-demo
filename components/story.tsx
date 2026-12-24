import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { albums, reels } from '@/content/media';
import { ExternalSource, Kicker, StillImage } from './presentation';

const chapters = [
  { title: 'On the road', location: 'Beach to Beach / Tobago', text: 'Follow the procession through a sequence of street portraits and open-air Carnival scenes.',
    still: albums[1].photos[0], href: '/albums/beach-to-beach', action: 'Open the album' },
  { title: 'In the crowd', location: 'Pavement Lime / Tobago', text: 'Next 99.1 FM’s Pavement Lime brings the crowd and the performers into the same frame.',
    still: reels[0].poster, href: '/videos/pavement-lime', action: 'Explore the reel' },
  { title: 'Back on the street', location: 'City Week J’ouvert / San Fernando', text: 'Street portraits from City Week bring the focus back to the people who make the celebration.',
    still: albums[3].photos[0], href: '/albums/san-fernando-city-week', action: 'Open the album' },
];

export function LensStory() {
  return <section className="lens-story section-space" aria-labelledby="lens-title"><div className="site-shell">
    <div className="section-heading"><div><Kicker>From Tobago to San Fernando</Kicker><h2 id="lens-title">The Caribbean<br /> through our <em>lens.</em></h2></div></div>
    <div className="story-chapters">{chapters.map((chapter, index) => <article key={chapter.title} className="story-chapter">
      <div className="story-image" data-story-image><StillImage still={chapter.still} sizes="(max-width: 760px) 90vw, 58vw" /></div>
      <div className="story-text"><p className="eyebrow">{String(index + 1).padStart(2, '0')} / {chapter.location}</p>
        <h3>{chapter.title}</h3><p>{chapter.text}</p>
        <Link className="text-link" href={chapter.href}>{chapter.action} <ArrowUpRight size={17} /></Link>
        <ExternalSource href={chapter.still.source}>Instagram source</ExternalSource>
      </div>
    </article>)}</div>
  </div></section>;
}

const process = [
  ['Brief', 'Share the run of show, access details and the people or moments you want covered.'],
  ['Capture', 'Plan where the camera needs to be, from the first arrival to the final performance.'],
  ['Edit', 'Agree on the story, the selects and the formats you’ll need for your audience.'],
  ['Deliver', 'Set delivery priorities for your recap, album or social channels when you request a quote.'],
];

export function BehindLens() {
  return <section className="site-shell behind-lens section-space" aria-labelledby="behind-title">
    <div className="section-heading"><div><Kicker>For promoters & businesses</Kicker><h2 id="behind-title">Behind the <em>lens.</em></h2></div>
      <Link className="button button-accent" href="/inquire?project=collaboration">Enquire about a collaboration <ArrowUpRight size={17} /></Link></div>
    <p className="process-intro">Planning a fete, a band launch or a brand activation? Start with what’s happening, who needs to see it and where the finished material will be used.</p>
    <ol className="process-list">{process.map(([title, detail], index) => <li key={title} data-process>
      <span className="eyebrow">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{detail}</p>
    </li>)}</ol>
  </section>;
}
