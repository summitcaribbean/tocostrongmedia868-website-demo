'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { reelEvents } from '@/content/events';
import { FilmPlayer } from './film';
import { Picture } from './picture';
import { External } from './ui';

/** Reels stand side by side like a row of screens. The chosen one opens and the rest close up around it. */
export function ReelWall({ initial, syncPath = false }: { initial?: string; syncPath?: boolean }) {
  const [index, setIndex] = useState(() => Math.max(0, reelEvents.findIndex(({ slug }) => slug === initial)));
  const wall = useRef<HTMLUListElement>(null);
  const touched = useRef(false);

  useEffect(() => {
    if (!touched.current) return;
    const track = wall.current!;
    if (track.scrollWidth > track.clientWidth + 4) {
      const item = track.children[index] as HTMLElement;
      track.scrollTo({ left: item.offsetLeft - (track.clientWidth - item.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }, [index]);

  function choose(next: number, focus = false) {
    touched.current = true;
    const target = (next + reelEvents.length) % reelEvents.length;
    setIndex(target);
    if (syncPath) history.replaceState(history.state, '', '/videos/' + reelEvents[target].slug);
    if (focus) requestAnimationFrame(() => wall.current?.querySelectorAll<HTMLElement>('.reel-tab')[target].focus({ preventScroll: true }));
  }

  return <div className="reel-wall" onKeyDown={(event) => {
    if (!(event.target as HTMLElement).classList.contains('reel-tab')) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); choose(index + (event.key === 'ArrowRight' ? 1 : -1), true); }
  }}>
    <ul ref={wall} aria-label="Reels">{reelEvents.map((event, order) => {
      const reel = event.reel!;
      const open = order === index;
      return <li key={event.slug} className={'reel' + (open ? ' is-open' : '') + ' ink-' + event.ink} style={{ '--field': event.field } as CSSProperties}>
        <div className="reel-screen">{open && reel.file ? <FilmPlayer film={reel.file} title={reel.title} /> :
          <Picture still={reel.poster} sizes="(max-width: 899px) 76vw, 34vw" decorative={!open} />}</div>
        <button type="button" className="reel-tab" aria-pressed={open} onClick={() => choose(order)}><span className="face">{event.title}</span></button>
        <div className="reel-info" inert={!open}>
          <h3 className="face">{event.title}</h3>
          <p>{event.summary}</p>
          <p>Published by {reel.poster.publisher}{event.when ? '. ' + event.when : ''}.</p>
          <External href={reel.poster.source} tone={event.ink === 'dark' ? 'ink' : 'gold'}><Play size={16} fill="currentColor" aria-hidden="true" /> Watch on Instagram</External>
          {event.album && <Link className="text-link" href={event.href}>See the photographs</Link>}
        </div>
      </li>;
    })}</ul>
    <div className="wrap reel-controls">
      <button type="button" aria-label="Previous reel" onClick={() => choose(index - 1)}><ArrowLeft size={22} /></button>
      <p aria-live="polite">{index + 1} of {reelEvents.length}<span className="sr-only">: {reelEvents[index].title}</span></p>
      <button type="button" aria-label="Next reel" onClick={() => choose(index + 1)}><ArrowRight size={22} /></button>
    </div>
  </div>;
}
