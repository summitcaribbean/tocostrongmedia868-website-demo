'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function CinematicMotion({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!scope.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(scope.current);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const select = gsap.utils.selector(scope);
      const heroMedia = select('[data-focus-opening] > img');
      const reticle = select('[data-focus-reticle]');
      if (heroMedia.length) gsap.from(heroMedia, { filter: 'blur(6px) saturate(.72) brightness(.56)', duration: 0.76, ease: 'power2.out', clearProps: 'filter' });
      if (reticle.length) gsap.fromTo(reticle, { scale: 1.09, opacity: 0.72 }, { scale: 1, opacity: 0, duration: 0.77, ease: 'power2.out' });
      if (select('[data-title-line]').length) {
        gsap.from('[data-title-line]', { yPercent: 85, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'power4.out', clearProps: 'all' });
        gsap.from('[data-hero-copy]', { y: 14, opacity: 0, duration: 0.55, delay: 0.25, stagger: 0.09, clearProps: 'all' });
      }
      select('[data-expand]').forEach((frame) => {
        gsap.from(frame, { scale: 0.95, clipPath: 'inset(2% 3%)', ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top 94%', end: 'top 47%', scrub: 0.35 } });
      });
      select('[data-project-image]').forEach((frame) => {
        gsap.from(frame, { clipPath: 'inset(0% 0% 10% 0%)', duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: frame, start: 'top 95%', once: true }, clearProps: 'clipPath' });
      });
      select('[data-story-image]').forEach((frame) => {
        gsap.from(frame, { clipPath: 'inset(0% 12% 0% 0%)', ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top 98%', end: 'top 56%', scrub: 0.25 } });
      });
      const process = select('[data-process]');
      if (process.length) gsap.from(process, { y: 14, duration: 0.38, stagger: 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: process[0], start: 'top 91%', once: true }, clearProps: 'transform' });
      select('[data-finale]').forEach((frame) => {
        gsap.from(frame.querySelector('h2'), { y: 28, opacity: 0.65, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: frame, start: 'top 90%', once: true }, clearProps: 'all' });
      });
    }, scope.current);
    return () => media.revert();
  }, []);
  return <div ref={scope}>{children}</div>;
}
