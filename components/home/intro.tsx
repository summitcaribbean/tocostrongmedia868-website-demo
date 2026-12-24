'use client';

import gsap from 'gsap';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const key = 'toco-lens';

export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const skip = useRef<(() => void) | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const page = document.documentElement;
    if (page.dataset.intro !== 'play') return;
    const layer = root.current!;
    const behind = [document.querySelector('.site-header'), document.getElementById('home-content'), document.querySelector('.finale')];
    behind.forEach((element) => element?.setAttribute('inert', ''));
    layer.focus({ preventScroll: true });
    let lens: { state: Record<string, number>; render(): void; resize(): void; dispose(): void } | null = null;
    let settled = false, closed = false;
    const timeline = gsap.timeline({ paused: true });

    const settle = () => { if (!settled) { settled = true; window.dispatchEvent(new Event('toco:settle')); } };
    function finish() {
      if (closed) return;
      closed = true;
      settle();
      window.clearTimeout(limit);
      try { sessionStorage.setItem(key, 'seen'); } catch { /* The opening can replay if storage is off. */ }
      behind.forEach((element) => element?.removeAttribute('inert'));
      page.dataset.intro = 'done';
      document.getElementById('home-title')?.focus({ preventScroll: true });
      setDone(true);
    }
    // The lens must never hold the page hostage.
    const limit = window.setTimeout(finish, 9000);
    const leave = () => { timeline.pause(); settle(); gsap.to(layer, { autoAlpha: 0, duration: .4, ease: 'power2.inOut', onComplete: finish }); };
    skip.current = leave;
    const keys = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || (event.key === 'Enter' && event.target === layer)) leave();
      if (event.key === 'Tab') { event.preventDefault(); layer.querySelector('button')?.focus(); }
    };
    window.addEventListener('keydown', keys);
    const resize = () => { lens?.resize(); lens?.render(); };
    window.addEventListener('resize', resize);

    (async () => {
      const family = getComputedStyle(page).getPropertyValue('--font-board').split(',')[0].trim() || 'sans-serif';
      const wait = <T,>(work: Promise<T>, time: number) => Promise.race([work, new Promise<void>((resolve) => setTimeout(resolve, time))]);
      const photo = document.querySelector<HTMLImageElement>('.hero-photos img');
      try {
        const [{ createLens }] = await Promise.all([import('./lens-scene'),
          wait(document.fonts.load('800 68px ' + family).catch(() => []), 1500), photo ? wait(photo.decode().catch(() => {}), 2000) : null]);
        if (closed) return;
        lens = createLens(canvas.current!, family);
      } catch (error) { console.warn('Lens opening unavailable', error); finish(); return; }
      const { state } = lens;
      const draw = () => lens?.render();
      draw();
      timeline
        .fromTo(canvas.current, { opacity: 0 }, { opacity: 1, duration: .5, ease: 'power1.inOut' }, 0)
        .set(layer, { attr: { 'data-live': 'true' } }, .6)
        .to(state, { turn: 0, tilt: 0, light: .35, duration: 1.6, ease: 'power3.inOut' }, 0)
        .to(state, { dolly: .115, duration: 2.7, ease: 'power2.inOut' }, 0)
        .fromTo('.intro-badge', { autoAlpha: 0, scale: .82 }, { autoAlpha: 1, scale: 1, duration: .6, ease: 'power3.out' }, 1.25)
        .fromTo('.intro-name span', { autoAlpha: 0, fontVariationSettings: '"wdth" 50, "wght" 800' },
          { autoAlpha: 1, fontVariationSettings: '"wdth" 118, "wght" 800', duration: .9, ease: 'expo.inOut' }, 1.05)
        .to('.intro-badge', { autoAlpha: 0, scale: 1.12, duration: .35, ease: 'power2.in' }, 2.15)
        .to(state, { iris: .62, duration: .95, ease: 'power3.inOut' }, 2.2)
        .fromTo('.hero-photos', { filter: 'blur(14px)' }, { filter: 'blur(0px)', duration: .8, ease: 'power2.inOut', clearProps: 'filter' }, 2.4)
        .to('.intro-name span, .intro-skip', { autoAlpha: 0, duration: .4, ease: 'power2.in' }, 3.1)
        .to(state, { iris: 1, duration: .7, ease: 'power2.inOut' }, 3.1)
        .to(state, { glass: 0, duration: .5 }, 3.4)
        .to(state, { dolly: 1, duration: 1.05, ease: 'power3.in' }, 3.1)
        .add(() => { window.dispatchEvent(new Event('toco:push')); }, 3.1)
        .add(settle, 3.85)
        .add(finish, 4.2)
        .eventCallback('onUpdate', draw)
        .timeScale(1.2)
        .play();
    })();

    return () => {
      window.clearTimeout(limit);
      window.removeEventListener('keydown', keys);
      window.removeEventListener('resize', resize);
      behind.forEach((element) => element?.removeAttribute('inert'));
      timeline.kill();
      lens?.dispose();
      lens = null;
    };
  }, []);

  if (done) return null;
  return <div ref={root} className="intro" role="dialog" aria-modal="true" aria-label="Toco Strong Media 868 opening" tabIndex={-1}
    onClick={() => skip.current?.()}>
    <canvas ref={canvas} aria-hidden="true" />
    <Image className="intro-badge" src="/media/branding/badge.webp" width={190} height={190} alt="" preload />
    <p className="intro-name"><span>Toco Strong</span><span>Media 868</span></p>
    <button type="button" className="intro-skip" onClick={(event) => { event.stopPropagation(); skip.current?.(); }}>Skip opening</button>
  </div>;
}
