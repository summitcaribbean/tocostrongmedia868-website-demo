import type { Metadata } from 'next';
import { albumOf } from '@/content/media';
import { Board } from '@/components/board';
import { Picture } from '@/components/picture';
import { ServiceDesk } from '@/components/service-desk';
import { ButtonLink, Closer } from '@/components/ui';

export const metadata: Metadata = { title: 'Services', description: 'Photography and videography for Carnival, live events, promoters and brands across Trinidad and Tobago.' };

const brief = [
  ['The date and the hours', 'When it starts, when it ends, and the part you can’t afford to miss.'],
  ['The place', 'Venue or route, plus parking, passes and anywhere a camera can’t go.'],
  ['The run of show', 'Who’s on, in what order. A rough list is enough to plan around.'],
  ['The people', 'Performers, guests, sponsors or family who need to be in the pictures.'],
  ['Where it will live', 'Instagram, a flyer, a press release or a family album. It changes how things are shot.'],
  ['Your budget', 'Optional. A range helps shape the coverage to fit.'],
];
const steps = [
  ['Enquire', 'Send the basics: what, when, where and the kind of coverage you have in mind.'],
  ['Talk it through', 'Go over the run of show, agree what’s being delivered and settle the quote before anyone packs a bag.'],
  ['The event', 'The camera follows the plan, and stays ready for whatever wasn’t on it.'],
  ['Delivery', 'You receive what was agreed, in the format and on the timeline set at the start.'],
];
const kinds = ['Carnival and mas', 'J’ouvert', 'Fetes and cruises', 'Concerts and stage shows', 'Brand activations', 'Launches and community events', 'Private celebrations'];

export default function Services() {
  return <>
    <header className="page-head wrap"><Board name="camera" as="h1" />
      <p>Photography and videography for people putting something on in Trinidad &amp; Tobago. Pick a service to see what’s involved.</p></header>
    <ServiceDesk />
    <section className="kinds wrap" aria-labelledby="kinds-title"><h2 id="kinds-title">What can we talk about?</h2>
      <p className="face">{kinds.map((kind, index) => <span key={kind}>{kind}{index < kinds.length - 1 ? ', ' : '.'}</span>)}</p></section>
    <section className="brief" aria-labelledby="brief-title"><div className="wrap">
      <div className="brief-head"><h2 id="brief-title" className="face">What to have ready</h2>
        <p>You don’t need all of it to get in touch. The more you know, the closer the quote.</p></div>
      <dl>{brief.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
    </div></section>
    <section className="partners" aria-labelledby="partners-title">
      <div className="partners-picture"><Picture still={albumOf('beach-to-beach')!.photos[3]} sizes="(max-width: 899px) 100vw, 50vw" /></div>
      <div className="partners-copy"><h2 id="partners-title" className="face">Promoters and brands</h2>
        <p>The Toco Strong feed already carries promo reels for cruises and coverage from a radio station lime. If you have an event to fill or a product to put in front of a fete crowd, start with what you want people to do next.</p>
        <p>Useful things to raise: promo clips before the date, coverage on the day, a recap afterwards, and how partners and sponsors should be credited.</p>
        <ButtonLink href="/inquire?project=collaboration">Start a collaboration</ButtonLink></div>
    </section>
    <section className="process wrap" aria-labelledby="process-title"><h2 id="process-title" className="face">From enquiry to delivery</h2>
      <ol>{steps.map(([title, text], index) => <li key={title}><b className="face" aria-hidden="true">{index + 1}</b><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
    <Closer />
  </>;
}
