'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { StillImage } from './presentation';
import type { Still } from '@/content/media';

export type CoverPrint = { still: Still; href: string; caption: string };

export function CoverPrints({ prints }: { prints: readonly CoverPrint[] }) {
  const scope = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = scope.current;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
      const items = gsap.utils.toArray<HTMLElement>('[data-depth]', element);
      const axes = items.map((item) => ({ x: gsap.quickTo(item, 'x', { duration: .55 }), y: gsap.quickTo(item, 'y', { duration: .55 }) }));
      const move = (event: PointerEvent) => {
        const bounds = element.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - .5;
        const y = (event.clientY - bounds.top) / bounds.height - .5;
        axes.forEach((axis, index) => { axis.x(x * (index + 1) * 15); axis.y(y * (index + 1) * 9); });
      };
      const reset = () => axes.forEach(({ x, y }) => { x(0); y(0); });
      element.addEventListener('pointermove', move);
      element.addEventListener('pointerleave', reset);
      gsap.to('[data-prints-line]', { xPercent: 7, ease: 'none',
        scrollTrigger: { trigger: element, start: 'top 45%', end: 'bottom top', scrub: .5 } });
      return () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', reset); };
    }, element);
    return () => motion.revert();
  }, []);

  return <div className="cover-prints" ref={scope}>
    {prints.map((print, index) => <Link className={'cover-print print-' + index} href={print.href} key={print.href} aria-label={print.caption} data-depth>
      <div className="cover-picture"><StillImage still={print.still}
        sizes={index === 1 ? '(max-width: 700px) 72vw, 53vw' : '(max-width: 700px) 34vw, 28vw'} preload={index === 1} /></div>
      <span>{print.caption}</span>
    </Link>)}
    <span className="cover-print-line" data-prints-line aria-hidden="true" />
  </div>;
}
