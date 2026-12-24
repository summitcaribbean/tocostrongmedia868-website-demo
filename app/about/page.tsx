import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { albumOf, instagram, reelOf } from '@/content/media';
import { Board } from '@/components/board';
import { Picture } from '@/components/picture';
import { Closer, External } from '@/components/ui';

export const metadata: Metadata = { title: 'About', description: 'Toco Strong Media 868 is a photography and videography business covering culture and entertainment across Trinidad and Tobago.' };

export default function About() {
  const jab = albumOf('wicked-jab')!.photos, beach = albumOf('beach-to-beach')!.photos, city = albumOf('san-fernando-city-week')!.photos;
  return <>
    <header className="about-head">
      <div className="about-strip" aria-hidden="true">
        {[jab[1], beach[2], reelOf('trini-soca-cruise')!.poster, city[0]].map((still) => <div key={still.src}><Picture still={still} sizes="(max-width: 899px) 50vw, 26vw" decorative eager /></div>)}
      </div>
      <div className="wrap"><Board name="middle" as="h1" /></div>
    </header>
    <section className="about-who wrap" aria-label="Who we are">
      <p className="about-statement">Toco Strong Media 868 is a photography and videography business working across Trinidad &amp; Tobago. It goes where the culture is loudest: on the road, in the mud, at the lime and out on the boat.</p>
      <div><Image src="/media/branding/badge.webp" width={150} height={150} alt="Toco Strong Media badge, a blue and violet camera aperture" />
        <p>868 is the dialling code for Trinidad &amp; Tobago, and the whole of it is the beat.</p></div>
    </section>
    <section className="about-approach" aria-labelledby="approach-title">
      <div className="approach-picture"><Picture still={albumOf('carnival-sunday')!.photos[1]} sizes="(max-width: 899px) 100vw, 46vw" /></div>
      <div className="approach-copy"><h2 id="approach-title" className="face">Close enough to count the beads</h2>
        <p>Carnival is easy to photograph from far away. It’s all colour. Up close it turns into people: a masquerader smiling beside a brick wall, mud drying on somebody’s shoulder, one man in a bowler hat with his arms out and the whole crowd behind him.</p>
        <p>That’s the distance these pictures are taken from. You see who was there as well as what was on.</p></div>
    </section>
    <section className="about-scene wrap" aria-labelledby="scene-title">
      <h2 id="scene-title" className="face">Part of the scene</h2>
      <div><h3>Carnival and J’ouvert</h3><p>Tobago’s Carnival Sunday and the Monday road from Store Bay to Pigeon Point. Wicked Jab. City Week in San Fernando.</p><Link className="text-link" href="/work">Browse the coverage</Link></div>
      <div><h3>Fetes, limes and cruises</h3><p>Next 99.1 FM’s Pavement Lime in Crown Point, and promo reels for the cruises that sail on Harbour Master.</p><Link className="text-link" href="/videos">Go to the reels</Link></div>
      <div><h3>Credit where it’s due</h3><p>The scene shares its pictures. Some of this work was published by TriniTube 868 or by the events themselves, and every photograph names the account that posted it.</p><External href={instagram}>Follow the feed</External></div>
    </section>
    <section className="about-work" aria-labelledby="work-title"><div className="wrap">
      <h2 id="work-title" className="face">Three ways in</h2>
      <ul>
        <li><Link href="/inquire?service=photography"><b className="face">Have an event covered</b><span>Bands, fetes, stage shows, launches and private celebrations.</span></Link></li>
        <li><Link href="/inquire?service=videography"><b className="face">Promote the next one</b><span>Short reels that give people a reason to buy the ticket.</span></Link></li>
        <li><Link href="/inquire?project=collaboration"><b className="face">Collaborate</b><span>Brands, venues, artists and other media houses.</span></Link></li>
      </ul></div></section>
    <Closer />
  </>;
}
