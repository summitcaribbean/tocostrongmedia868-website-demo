import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { albumOf, instagram, reelOf, type Still } from '@/content/media';
import { Board } from '@/components/board';
import { Picture } from '@/components/picture';
import { ButtonLink, External } from '@/components/ui';

export const metadata: Metadata = { title: 'About', description: 'Toco Strong Media 868 covers Carnival, J’ouvert, fetes and live events across Trinidad and Tobago, from inside the crowd.' };

const jab = albumOf('wicked-jab')!.photos, beach = albumOf('beach-to-beach')!.photos, sunday = albumOf('carnival-sunday')!.photos;
const lime = reelOf('pavement-lime')!.poster, cruise = reelOf('trini-soca-cruise')!.poster, glow = reelOf('glow-edition')!.poster;

function Inline({ still }: { still: Still }): ReactNode { return <span className="inline-picture"><Picture still={still} sizes="240px" decorative /></span>; }

export default function About() {
  return <>
    <header className="about-head">
      <div className="about-photo"><Picture still={lime} sizes="100vw" preload /></div>
      <div className="wrap"><Board name="about" as="h1" /></div>
    </header>
    <section className="about-manifesto wrap" aria-label="How we see it">
      <p>You can watch Carnival from the stands. <Inline still={beach[0]} /> Toco Strong Media 868 covers it from the road, where the <Inline still={jab[0]} /> mud lands, the <Inline still={sunday[1]} /> beads catch the light and somebody is always <Inline still={cruise} /> laughing.</p>
    </section>
    <section className="about-pairs" aria-label="What we look for">
      <article><div><Picture still={sunday[1]} sizes="(max-width: 899px) 100vw, 50vw" /></div>
        <h2 className="face">The person inside the costume</h2><p>Mas is made by hand and worn by people. The camera stays close enough to show both: the beadwork, and the face under it.</p></article>
      <article><div><Picture still={jab[2]} sizes="(max-width: 899px) 100vw, 40vw" /></div>
        <h2 className="face">The second after the pose</h2><p>People hold a smile for the lens, then they relax. That second frame is often the true one, so the camera stays up.</p></article>
    </section>
    <section className="about-beat" aria-labelledby="beat-title"><div className="wrap">
      <h2 id="beat-title" className="face">Where you’ll find the camera</h2>
      <ul>{([
        ['On the road', 'Carnival Sunday and Monday wear in Tobago.', beach[3], '/albums/beach-to-beach'],
        ['In the mud', 'J’ouvert with Wicked Jab and San Fernando City Week.', jab[1], '/albums/wicked-jab'],
        ['At the lime', 'Next 99.1 FM’s Pavement Lime at Crown Point.', lime, '/videos/pavement-lime'],
        ['On the water', 'Promotion for cruises leaving on Harbour Master.', glow, '/videos/glow-edition'],
      ] as [string, string, Still, string][]).map(([title, text, still, href]) => <li key={title}><Link href={href}><span className="beat-picture"><Picture still={still} sizes="(max-width: 899px) 40vw, 24vw" decorative /></span>
        <strong className="face">{title}</strong><span>{text}</span></Link></li>)}</ul></div></section>
    <section className="about-value wrap" aria-labelledby="value-title">
      <Image src="/media/branding/badge.webp" width={210} height={210} alt="Toco Strong Media badge, a blue and violet camera aperture" />
      <div><h2 id="value-title" className="face">What it means for your event</h2>
        <p>People look for themselves the morning after. When the pictures are good they share them, tag their friends and put your event’s name in front of everyone who stayed home. That is the job: coverage that keeps working after the sound system packs up.</p>
        <p>The scene shares its work, so credit matters here. Some pictures on this site were published by TriniTube 868 or by the events themselves, and every one names the account that posted it.</p>
        <div className="row"><ButtonLink href="/services">See the services</ButtonLink><External href={instagram}>Follow on Instagram</External></div></div>
    </section>
  </>;
}
