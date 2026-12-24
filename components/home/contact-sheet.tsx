'use client';

import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { useRef, useState, type CSSProperties } from 'react';
import { albumEvents, mediaSummary } from '@/content/events';
import { Board } from '../board';
import { Picture } from '../picture';
import { Button, ButtonLink } from '../ui';

const frames = albumEvents.flatMap((event) => event.album!.photos.map((still) => ({ still, event })));

export function ContactSheet() {
  const [picked, setPicked] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const title = useRef<HTMLHeadingElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const last = useRef(0);
  const chosen = picked === null ? null : frames[picked];
  const move = { duration: reduce ? 0 : .85, ease: [.62, .03, .16, 1] as const };

  function pick(index: number) {
    last.current = index;
    setPicked(index);
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      sheet.current?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    });
  }
  function back() {
    setPicked(null);
    requestAnimationFrame(() => sheet.current?.querySelectorAll('button')[last.current]?.focus({ preventScroll: true }));
  }

  const spread = chosen ? [picked!, ...frames.flatMap((frame, index) => frame.event === chosen.event && index !== picked ? [index] : [])] : [];

  return <section className="sheet" aria-labelledby="sheet-title">
    <div className="wrap">
      <header className="sheet-head"><Board name="frame" id="sheet-title" />
        <p>{chosen ? 'That one frame, back with the rest of its event. This is how coverage reaches you: chosen, ordered and easy to find again.' :
          `One contact sheet, ${frames.length} photographs, ${albumEvents.length} events. Pick any frame and watch it become the finished gallery.`}</p></header>
      <LayoutGroup>
        <div ref={sheet} className={'sheet-stage' + (chosen ? ' is-spread spread-' + spread.length : '')} style={chosen ? { '--field': chosen.event.field } as CSSProperties : undefined}>
          {frames.map(({ still, event }, index) => {
            const seat = spread.indexOf(index);
            return <motion.button layout key={still.src} type="button" transition={move} data-seat={chosen ? (seat < 0 ? 'strip' : seat) : undefined}
              aria-label={(chosen ? 'Show ' : 'Pull frame ') + (index + 1) + ', ' + event.title + ': ' + still.alt} aria-pressed={picked === index}
              onClick={() => pick(index)}>
              <motion.span layout transition={move}><Picture still={still} sizes={'(max-width: 899px) 60vw, 34vw'} decorative /></motion.span>
              {!chosen && <small aria-hidden="true">{index + 1}</small>}
            </motion.button>;
          })}
          {chosen && <motion.div key={chosen.event.slug} className={'spread-copy ink-' + chosen.event.ink} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : .5, delay: reduce ? 0 : .45 }}>
            <h3 ref={title} tabIndex={-1} className="face">{chosen.event.title}</h3>
            <p>{chosen.event.summary}</p>
            <p>{[mediaSummary(chosen.event), chosen.event.location].filter(Boolean).join(', ')}. Published by {chosen.still.publisher}.</p>
            <div className="row"><ButtonLink href={chosen.event.href}>Open the gallery</ButtonLink>
              <Button tone="line" onClick={back}><ArrowLeft size={18} /> Contact sheet</Button></div>
          </motion.div>}
        </div>
      </LayoutGroup>
    </div>
  </section>;
}
