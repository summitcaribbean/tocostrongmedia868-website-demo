'use client';

import gsap from 'gsap';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { reelEvents } from '@/content/events';
import { Board, type BoardName } from './board';
import { FilmPlayer } from './film';
import { Picture } from './picture';
import { External } from './ui';

const count = reelEvents.length;
const wrap = (value: number) => ((value % count) + count * 1.5) % count - count / 2;

/**
 * Reel covers on a turning ring. Drag, swipe, use the arrows or choose any cover.
 * When a cleared video file is added to a reel in content/media.ts, it plays in the front position.
 */
export function ReelRing({ initial, syncPath = false, heading: Heading = 'h3' }: { initial?: string; syncPath?: boolean; heading?: 'h2' | 'h3' }) {
  const [index, setIndex] = useState(() => Math.max(0, reelEvents.findIndex(({ slug }) => slug === initial)));
  const [turned, setTurned] = useState(false);
  const ring = useRef<HTMLDivElement>(null);
  const turn = useRef({ at: index });
  const paint = useRef(() => {});
  const event = reelEvents[index], reel = event.reel!;

  useEffect(() => {
    const cards = gsap.utils.toArray<HTMLElement>('.ring-card', ring.current!);
    paint.current = () => {
      const width = cards[0].offsetWidth;
      cards.forEach((card, order) => {
        const away = wrap(order - turn.current.at), far = Math.abs(away), side = Math.sign(away);
        const near = Math.min(1, far);
        const x = side * (near * width * .74 + Math.max(0, far - 1) * width * .5);
        card.style.transform = `translate3d(${x}px, 0, ${-near * 210 - Math.max(0, far - 1) * 150}px) rotateY(${-side * near * 38}deg)`;
        card.style.zIndex = String(20 - Math.round(far * 4));
        card.style.setProperty('--dim', String(Math.min(.82, far * .48)));
        card.style.visibility = far > 2.6 ? 'hidden' : 'visible';
      });
    };
    paint.current();
    const size = new ResizeObserver(() => paint.current());
    size.observe(ring.current!);
    const state = turn.current;
    return () => { size.disconnect(); gsap.killTweensOf(state); };
  }, []);

  function go(target: number) {
    const from = turn.current.at, to = from + wrap(target - from);
    const next = ((Math.round(to) % count) + count) % count;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.to(turn.current, { at: to, duration: calm ? 0 : .95, ease: 'power3.inOut', overwrite: true, onUpdate: () => paint.current() });
    if (next === index) return;
    setTurned(true);
    setIndex(next);
    if (syncPath) history.replaceState(history.state, '', '/videos/' + reelEvents[next].slug);
  }

  const drag = useRef<{ x: number; at: number; moved: boolean } | null>(null);
  return <div className={'ring ink-light'} style={{ '--field': event.field } as CSSProperties}
    onKeyDown={(key) => {
      if (key.key !== 'ArrowLeft' && key.key !== 'ArrowRight') return;
      key.preventDefault();
      go(index + (key.key === 'ArrowRight' ? 1 : -1));
    }}>
    <div ref={ring} className="ring-stage" role="group" aria-label="Reel covers"
      onPointerDown={(down) => { drag.current = { x: down.clientX, at: turn.current.at, moved: false }; gsap.killTweensOf(turn.current); }}
      onPointerMove={(move) => {
        if (!drag.current) return;
        const by = move.clientX - drag.current.x;
        if (Math.abs(by) > 6 && !drag.current.moved) { drag.current.moved = true; ring.current!.setPointerCapture(move.pointerId); }
        if (drag.current.moved) { turn.current.at = drag.current.at - by / (ring.current!.querySelector<HTMLElement>('.ring-card')!.offsetWidth * .74); paint.current(); }
      }}
      onPointerUp={() => { const moved = drag.current?.moved; if (moved) go(Math.round(turn.current.at)); window.setTimeout(() => { drag.current = null; }); }}
      onPointerCancel={() => { drag.current = null; go(Math.round(turn.current.at)); }}>
      {reelEvents.map((entry, order) => <button type="button" key={entry.slug} className={'ring-card' + (order === index ? ' is-front' : '') + (order === index && turned ? ' is-cut' : '')}
        aria-label={entry.title} aria-pressed={order === index} onClick={() => { if (!drag.current?.moved) go(order); }}
        style={{ '--fx': entry.reel!.poster.focus[0] * 100 + '%', '--fy': entry.reel!.poster.focus[1] * 100 + '%' } as CSSProperties}>
        {order === index && entry.reel!.file ? <FilmPlayer film={entry.reel!.file} title={entry.title} /> :
          <Picture still={entry.reel!.poster} sizes="(max-width: 899px) 66vw, 30vw" decorative draggable={false} />}</button>)}
    </div>
    <div className="wrap ring-copy">
      <div key={event.slug} className="ring-text" aria-live="polite">
        <Board name={event.slug as BoardName} as={Heading} />
        <p>{event.summary}</p>
        <p className="ring-credit">{[event.when, 'Published by ' + reel.poster.publisher].filter(Boolean).join('. ')}.</p>
        <div className="row"><External href={reel.poster.source} tone="gold">Watch on Instagram</External>
          {event.album && <Link className="text-link" href={event.href}>See the photographs</Link>}</div>
      </div>
      <div className="ring-steps"><button type="button" aria-label="Previous reel" onClick={() => go(index - 1)}><ArrowLeft size={22} /></button>
        <button type="button" aria-label="Next reel" onClick={() => go(index + 1)}><ArrowRight size={22} /></button><span>{index + 1} of {count}</span></div>
    </div>
  </div>;
}
