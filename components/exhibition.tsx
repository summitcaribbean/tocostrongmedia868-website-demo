'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalSource, StillImage } from './presentation';
import type { Chapter } from '@/content/editorial';

export function Exhibition({ chapters }: { chapters: readonly Chapter[] }) {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const scroll = useRef<ScrollTrigger | null>(null);
  const reduce = useReducedMotion();
  const touchStart = useRef<number | null>(null);
  const active = chapters[index];
  const chapterCount = chapters.length;

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(element);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const trigger = ScrollTrigger.create({
        trigger: element, start: 'top top', end: 'bottom bottom',
        onUpdate: ({ progress }) => setIndex(Math.min(chapterCount - 1, Math.floor(progress * chapterCount))),
      });
      scroll.current = trigger;
      return () => { trigger.kill(); scroll.current = null; };
    });
    return () => media.revert();
  }, [chapterCount]);

  function select(next: number) {
    if (next < 0 || next >= chapterCount) return;
    setIndex(next);
    const trigger = scroll.current;
    if (trigger) {
      const progress = (next + .32) / chapterCount;
      window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * progress, behavior: 'instant' });
    }
  }

  return <section id="coverage" className="exhibition" aria-labelledby="exhibition-title">
    <div className="exhibit-intro shell">
      <h2 id="exhibition-title">The culture <em>in motion.</em></h2>
      <p>Follow the road, the jab and the crowd through three chapters of Trinidad & Tobago’s event culture.</p>
    </div>
    <div ref={track} className="exhibit-track">
      <div className="exhibit-stage">
        <div className={'exhibit-surface palette-' + active.palette}
          onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const delta = event.changedTouches[0].clientX - touchStart.current;
            touchStart.current = null;
            if (Math.abs(delta) > 48) select(index + (delta < 0 ? 1 : -1));
          }}>
          <div className="shell exhibit-grid">
            <div className="exhibit-media" aria-hidden="true">
              {chapters.map((chapter, position) => <div key={chapter.title}
                className={'exhibit-layer ' + (position === index ? 'is-current' : '')}
                style={{ zIndex: position === index ? 2 : undefined }}>
                <div className="exhibit-lead"><StillImage still={chapter.lead} sizes="(max-width: 730px) 89vw, 57vw" decorative /></div>
                <div className="exhibit-inset"><StillImage still={chapter.inset} sizes="(max-width: 730px) 34vw, 24vw" decorative /></div>
              </div>)}
            </div>
            <motion.div key={active.title} className="exhibit-copy"
              initial={reduce ? false : { clipPath: 'inset(0 0 25% 0)', y: 17 }} animate={{ clipPath: 'inset(0 0 0% 0)', y: 0 }}
              transition={{ duration: reduce ? 0 : .46, ease: [.2,.67,.2,1] }}>
              <p className="eyebrow">{active.context}</p>
              <h3>{active.title}</h3><p>{active.text}</p>
              <Link href={active.href} className="button button-accent">{active.action} <ArrowUpRight size={18} /></Link>
              <div className="exhibit-credit"><ExternalSource href={active.lead.source}>{active.lead.publisher}</ExternalSource>
                {active.inset.source !== active.lead.source && <ExternalSource href={active.inset.source}>Inset source</ExternalSource>}</div>
            </motion.div>
            <nav className="exhibit-controls" aria-label="Culture in Motion chapters">
              {chapters.map((chapter, position) => <button key={chapter.title} type="button" aria-pressed={index === position}
                onClick={() => select(position)}>{chapter.context.split(' / ')[0]}</button>)}
            </nav>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
