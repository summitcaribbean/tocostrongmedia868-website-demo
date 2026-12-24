import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { albums, instagram } from '@/content/media';
import { ContactFinale, ExternalSource, StillImage } from '@/components/presentation';

export const metadata: Metadata = { title: 'About', description: 'About Toco Strong Media 868 and its photography and videography across Trinidad and Tobago.' };

export default function About() {
  const still = albums[2].photos[3];
  return <div className="about-page">
    <header className="page-intro shell"><p className="eyebrow">About Toco Strong Media 868</p>
      <h1>Part of <em>the scene.</em></h1><p className="intro-text">A Trinidad & Tobago photography and videography business.</p></header>
    <section className="shell about-spread section-bottom">
      <div className="about-photo"><StillImage still={still} sizes="(max-width: 750px) 90vw, 52vw" />
        <ExternalSource href={still.source}>{still.publisher} / Wicked Jab</ExternalSource></div>
      <div className="about-note"><h2>The people make <em>the picture.</em></h2>
        <p>The Toco Strong Media feed follows the culture close up, from Monday wear in Tobago to J’ouvert in San Fernando and the crowd at a radio lime.</p>
        <p>This collection brings those publications together so you can find an event again. The original post and its publisher are credited alongside the imagery.</p>
        <div className="action-row"><Link href="/work" className="button button-accent">Explore the archive <ArrowUpRight size={17} /></Link>
          <ExternalSource href={instagram}>Visit the Instagram profile</ExternalSource></div>
      </div>
    </section>
    <ContactFinale />
  </div>;
}
