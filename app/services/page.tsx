import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { booking, collaboration, details, type Detail } from '@/content/services';
import { albumOf } from '@/content/media';
import { Board } from '@/components/board';
import { Picture } from '@/components/picture';
import { FormatDesk, ShutterTable, SplitCoverage, Storyboard } from '@/components/services/demos';
import { ButtonLink } from '@/components/ui';

export const metadata: Metadata = { title: 'Services', description: 'Photography, videography, combined coverage and promotional media for events across Trinidad and Tobago.' };

function Facts({ involves, suits, bring, options }: Detail) {
  return <dl className="facts">
    <div><dt>What happens</dt><dd>{involves}</dd></div>
    <div><dt>Good for</dt><dd>{suits}</dd></div>
    <div><dt>Have ready</dt><dd>{bring}</dd></div>
    <div><dt>You could receive</dt><dd><ul>{options.map((option) => <li key={option}>{option}</li>)}</ul></dd></div>
  </dl>;
}

function Service({ id, title, detail, href, action, children }: { id: keyof typeof details; title: string; detail: Detail; href: string; action: string; children: ReactNode }) {
  return <section id={id} className={'service service-' + id} aria-labelledby={id + '-title'}><div className="wrap">
    <div className="service-demo">{children}</div>
    <div className="service-copy"><h2 id={id + '-title'} className="face">{title}</h2><Facts {...detail} /><ButtonLink href={href}>{action}</ButtonLink></div>
  </div></section>;
}

const steps = [
  ['Send the enquiry', 'The date, the place, the hours and the kind of coverage you want.'],
  ['Agree the plan', 'Go through the run of show, settle what you’ll receive and agree the quote.'],
  ['Cover the event', 'The camera follows the plan and stays ready for what nobody planned.'],
  ['Get your media', 'Delivered in the formats and by the date you agreed at the start.'],
];

export default function Services() {
  return <>
    <header className="page-head services-head wrap"><Board name="services" as="h1" />
      <div><p>Photographs, reels or both, planned around your event. Every quote starts with a short enquiry, and what you receive is agreed before the day.</p>
        <nav aria-label="Services on this page"><a href="#photography">Photography</a><a href="#videography">Videography</a><a href="#combined">Combined coverage</a><a href="#promotion">Promotional media</a><a href="#partners">Brands and promoters</a></nav></div></header>
    <Service id="photography" title="Photography" detail={details.photography} href={booking('photography')} action="Request photography"><ShutterTable /></Service>
    <Service id="videography" title="Videography" detail={details.videography} href={booking('videography')} action="Request videography"><Storyboard /></Service>
    <Service id="combined" title="Combined coverage" detail={details.combined} href={booking('both')} action="Request combined coverage"><SplitCoverage /></Service>
    <Service id="promotion" title="Promotional media" detail={details.promotion} href={collaboration} action="Talk about promotion"><FormatDesk /></Service>
    <section id="partners" className="partners" aria-labelledby="partners-title">
      <div className="partners-picture"><Picture still={albumOf('beach-to-beach')!.photos[3]} sizes="(max-width: 899px) 100vw, 50vw" /></div>
      <div className="partners-copy"><h2 id="partners-title" className="face">For brands and promoters, coverage is next year’s marketing</h2>
        <dl><div><dt>Before</dt><dd>Reels and pictures from the last event give people a reason to buy early.</dd></div>
          <div><dt>During</dt><dd>Your guests, your branding and your sponsors are photographed on purpose, not by luck.</dd></div>
          <div><dt>After</dt><dd>A gallery brings the crowd back to your page to find themselves, and gives sponsors proof of where their money went.</dd></div></dl>
        <ButtonLink href={collaboration}>Start a collaboration</ButtonLink></div>
    </section>
    <section className="process wrap" aria-labelledby="process-title"><h2 id="process-title" className="face">How it works</h2>
      <ol>{steps.map(([title, text], index) => <li key={title}><b className="face" aria-hidden="true">{index + 1}</b><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
  </>;
}
