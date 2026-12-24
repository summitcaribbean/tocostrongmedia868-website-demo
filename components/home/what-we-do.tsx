import Link from 'next/link';
import type { CSSProperties } from 'react';
import { albumOf, reelOf } from '@/content/media';
import { Board, type BoardName } from '../board';

// The names of the services are cut out of the photographs. `at` picks the slice of the picture that shows through.
const lines: { board: BoardName; href: string; text: string; src: string; at: [number, number] }[] = [
  { board: 'photography', href: '/services#photography', src: albumOf('carnival-sunday')!.photos[1].src, at: [58, 82],
    text: 'Portraits, costume, stage and crowd, shot from inside the event.' },
  { board: 'videography', href: '/services#videography', src: reelOf('carnival-sunday')!.poster.src, at: [4, 24],
    text: 'Reels and recaps planned as a sequence before the first song plays.' },
  { board: 'combined', href: '/services#combined', src: albumOf('san-fernando-city-week')!.photos[1].src, at: [40, 58],
    text: 'Stills and motion from one brief, so both look like the same event.' },
  { board: 'promotion', href: '/services#promotion', src: reelOf('trini-soca-cruise')!.poster.src, at: [14, 34],
    text: 'Pictures cut to size for the flyer, the story and the next ticket.' },
];

export function WhatWeDo() {
  return <section id="services" className="what" aria-labelledby="what-title">
    <div className="wrap">
      <h2 id="what-title">Toco Strong Media 868 is a Trinidad &amp; Tobago photography and videography business. It covers the culture from the middle of the crowd, and gives promoters, bands and brands pictures worth sharing.</h2>
      <ul>{lines.map(({ board, href, text, src, at }) => <li key={board}><Link href={href}
        style={{ '--photo': 'url(' + src + ')', '--from': at[0] + '%', '--to': at[1] + '%' } as CSSProperties}>
        <Board name={board} as="span" /><span className="what-line">{text}</span></Link></li>)}</ul>
    </div>
  </section>;
}
