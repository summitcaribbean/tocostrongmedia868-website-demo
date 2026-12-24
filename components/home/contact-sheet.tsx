'use client';

import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { albumEvents, mediaSummary } from '@/content/events';
import { Board } from '../board';
import { Picture } from '../picture';
import { Button, ButtonLink } from '../ui';

const frames = albumEvents.flatMap((event) => event.album!.photos.map((still) => ({ still, event })));

/** The studio's contact sheet: a loupe to look closer, a grease pencil to mark the pick, then the finished edit. */
export function ContactSheet() {
  const [picked, setPicked] = useState<number | null>(null);
  const [marked, setMarked] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const title = useRef<HTMLHeadingElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const loupe = useRef<HTMLSpanElement>(null);
  const last = useRef(0);
  const chosen = picked === null ? null : frames[picked];
  const looking = over === null ? null : frames[over];
  const move = { duration: reduce ? 0 : .85, ease: [.62, .03, .16, 1] as const };

  function show(index: number) {
    last.current = index;
    setMarked(null);
    setOver(null);
    setPicked(index);
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      if (sheet.current!.getBoundingClientRect().top < 70) sheet.current!.scrollIntoView({ block: 'start' });
    });
  }
  function pick(index: number) {
    if (chosen || reduce) { show(index); return; }
    if (marked !== null) return;
    setMarked(index);
    window.setTimeout(() => show(index), 480);
  }
  function back() {
    setPicked(null);
    requestAnimationFrame(() => sheet.current?.querySelectorAll<HTMLElement>(':scope > button')[last.current]?.focus({ preventScroll: true }));
  }
  function look(event: PointerEvent<HTMLButtonElement>, index: number) {
    if (event.pointerType !== 'mouse' || chosen || !loupe.current) return;
    if (over !== index) setOver(index);
    const box = event.currentTarget.querySelector('span')!.getBoundingClientRect(), stage = sheet.current!.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
    const size = box.width * 2.6;
    Object.assign(loupe.current.style, {
      transform: `translate3d(${event.clientX - stage.left}px, ${event.clientY - stage.top}px, 0)`,
      backgroundImage: `url(${frames[index].still.src})`, backgroundSize: size + 'px auto',
      backgroundPosition: `${-x * size + 95}px ${-y * size * 4 / 3 + 95}px`,
    });
  }

  const spread = chosen ? [picked!, ...frames.flatMap((frame, index) => frame.event === chosen.event && index !== picked ? [index] : [])] : [];
  const step = (delta: number) => show((picked! + delta + frames.length) % frames.length);

  return <section className="sheet" aria-labelledby="sheet-title">
    <div className="wrap">
      <header className="sheet-head"><Board name="pick" id="sheet-title" />
        <p aria-live="polite">{chosen ? 'Your pick, back with the rest of its event. This is how a set of pictures becomes a finished gallery.' :
          looking ? looking.event.title + ', ' + looking.event.album!.photos.length + ' frames. Choose one to build the edit.' :
          'Every photograph in the collection on one contact sheet. Look closer, mark a frame and see the edit come together.'}</p></header>
      <LayoutGroup>
        <div ref={sheet} className={'sheet-stage' + (chosen ? ' is-spread spread-' + spread.length : '')} onPointerLeave={() => setOver(null)}
          style={chosen ? { '--field': chosen.event.field } as CSSProperties : undefined}>
          {frames.map(({ still, event }, index) => {
            const seat = spread.indexOf(index);
            const quiet = !chosen && looking && looking.event !== event;
            return <motion.button layout key={still.src} type="button" transition={move} data-seat={chosen ? (seat < 0 ? 'strip' : seat) : undefined}
              className={quiet ? 'is-quiet' : undefined}
              aria-label={(chosen ? 'Show ' : 'Pick frame ') + (index + 1) + ', ' + event.title + ': ' + still.alt} aria-pressed={picked === index}
              onClick={() => pick(index)} onPointerMove={(move) => look(move, index)}>
              <motion.span layout transition={move}><Picture still={still} sizes="(max-width: 899px) 60vw, 34vw" decorative /></motion.span>
              {!chosen && <small aria-hidden="true">{index + 1}</small>}
              {marked === index && <svg viewBox="0 0 100 130" aria-hidden="true"><path pathLength="1" d="M52 8C22 4 5 30 6 66c1 38 22 58 46 56 30-2 44-32 41-64C90 28 72 6 40 12" /></svg>}
            </motion.button>;
          })}
          {chosen && <motion.div key={chosen.event.slug} className={'spread-copy ink-' + chosen.event.ink} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : .5, delay: reduce ? 0 : .45 }}>
            <h3 ref={title} tabIndex={-1} className="face">{chosen.event.title}</h3>
            <p>{chosen.event.summary}</p>
            <p>{[mediaSummary(chosen.event), chosen.event.location].filter(Boolean).join(', ')}. Published by {chosen.still.publisher}.</p>
            <div className="row"><ButtonLink href={chosen.event.href}>Open the gallery</ButtonLink>
              <Button tone="line" onClick={back}>Contact sheet</Button>
              <span className="spread-step"><button type="button" aria-label="Previous frame" onClick={() => step(-1)}><ArrowLeft size={20} /></button>
                <button type="button" aria-label="Next frame" onClick={() => step(1)}><ArrowRight size={20} /></button></span></div>
          </motion.div>}
          <span ref={loupe} className={'loupe' + (looking && marked === null ? ' is-on' : '')} aria-hidden="true" />
        </div>
      </LayoutGroup>
    </div>
  </section>;
}
