import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { albums, instagram } from '@/content/media';
import { ContactFinale, ExternalSource, Kicker, PageIntro, StillImage } from '@/components/presentation';

export const metadata: Metadata = { title: 'About', description: 'About Toco Strong Media 868 and its photography and videography across Trinidad and Tobago.' };

export default function About() {
  const still = albums[0].photos[1];
  return <>
    <PageIntro label="About Toco Strong Media 868" title="Memories in motion" description="Photography and videography across Trinidad and Tobago." />
    <section className="site-shell section-bottom about-layout">
      <div className="about-image"><StillImage still={still} sizes="(max-width: 780px) 90vw, 45vw" /></div>
      <div className="about-copy"><Kicker>Trinidad & Tobago</Kicker><h2>Hold on to how it felt.</h2>
        <p>Toco Strong Media 868 is a Trinidad and Tobago photography and videography business. Its Instagram bio puts the focus on capturing meaningful moments and preserving them as stories you can return to.</p>
        <p>Explore the site’s selection of Carnival photographs and reels, or get in touch about a shoot.</p>
        <div className="action-row"><Link href="/albums" className="button button-accent">Explore albums <ArrowUpRight size={16} /></Link>
          <ExternalSource href={instagram}>Visit the Instagram profile</ExternalSource></div>
      </div>
    </section>
    <ContactFinale />
  </>;
}
