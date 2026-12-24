'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight, ScanLine } from 'lucide-react';
import gsap from 'gsap';
import { StillImage } from './presentation';
import type { Still } from '@/content/media';

const sessionKey = 'toco-aperture-2026';

export function Entrance({ frames }: { frames: readonly Still[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const transition = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    let seen = false;
    try { seen = sessionStorage.getItem(sessionKey) === 'seen'; } catch { /* Storage can be disabled. */ }
    if (seen || location.hash) return;
    element.showModal();
    return () => { transition.current?.kill(); if (element.open) element.close(); };
  }, []);

  function entered() {
    try { sessionStorage.setItem(sessionKey, 'seen'); } catch { /* Keep the current page usable. */ }
    dialog.current?.close();
    document.documentElement.dataset.tocoEntered = 'true';
    document.getElementById('home-title')?.focus({ preventScroll: true });
  }

  function enter() {
    if (!dialog.current || matchMedia('(prefers-reduced-motion: reduce)').matches) { entered(); return; }
    if (transition.current?.isActive()) return;
    transition.current = gsap.to(dialog.current, { '--opening': '150%', duration: .66, ease: 'power3.inOut', onComplete: entered });
  }

  return <dialog className="aperture-intro" ref={dialog} aria-labelledby="aperture-title"
    onCancel={(event) => { event.preventDefault(); transition.current?.kill(); entered(); }}>
    <div className="aperture-content">
      <div className="aperture-top"><span><ScanLine size={19} aria-hidden="true" /> Trinidad & Tobago</span>
        <button type="button" onClick={() => { transition.current?.kill(); entered(); }}>Skip intro <ArrowUpRight size={16} /></button></div>
      <div className="aperture-stage">
        <div className="aperture-track"><span>Viewfinder</span><span aria-hidden="true">● ━━━</span></div>
        <div className="aperture-window" aria-hidden="true">
          {frames.map((still, index) => <div key={still.src} className={'aperture-image frame-' + index}>
            <StillImage still={still} sizes="(max-width: 660px) 85vw, 56vw" decorative />
          </div>)}
        </div>
        <span className="aperture-reticle" aria-hidden="true"><i /><i /><i /><i /><b>+</b></span>
      </div>
      <div className="aperture-bottom">
        <div><h2 id="aperture-title">Toco Strong <em>Media 868</em></h2><p>Photography & videography</p></div>
        <button className="button button-accent" type="button" onClick={enter}>Enter the experience <ArrowUpRight size={19} /></button>
      </div>
    </div>
  </dialog>;
}
