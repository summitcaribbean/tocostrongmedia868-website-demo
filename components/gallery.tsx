'use client';

import { ArrowLeft, ArrowRight, Maximize, Minimize, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { Still } from '@/content/media';
import { Picture } from './picture';
import { External } from './ui';

export function PhotoGallery({ photos, title }: { photos: readonly Still[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const active = photos[index];
  const step = (delta: number) => setIndex((current) => (current + delta + photos.length) % photos.length);
  const thumb = (at: number) => thumbs.current?.querySelectorAll<HTMLButtonElement>('button')[at];

  useEffect(() => {
    const update = () => setFullscreen(document.fullscreenElement === viewer.current && !!viewer.current);
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);

  /** The chosen print grows into the viewer, and shrinks back to its place on the wall when closed. */
  function carry(from: HTMLElement | null | undefined, to: () => HTMLElement | null | undefined, change: () => void) {
    if (!from || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { change(); return; }
    from.style.viewTransitionName = 'event-frame';
    document.documentElement.setAttribute('data-transition', 'frame');
    let target: HTMLElement | null | undefined;
    const transition = document.startViewTransition(() => {
      from.style.viewTransitionName = '';
      flushSync(change);
      target = to();
      if (target) target.style.viewTransitionName = 'event-frame';
    });
    const clean = () => { if (target) target.style.viewTransitionName = ''; document.documentElement.removeAttribute('data-transition'); };
    transition.finished.then(clean, clean);
  }

  function open(at: number) {
    setCanFullscreen(document.fullscreenEnabled);
    carry(thumb(at), () => stage.current, () => { setIndex(at); dialog.current?.showModal(); });
  }
  function close() {
    if (document.fullscreenElement === viewer.current) void document.exitFullscreen().catch(() => {});
    carry(stage.current, () => thumb(index), () => dialog.current?.close());
  }
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await viewer.current?.requestFullscreen();
    } catch { /* The viewer already fills the window. */ }
  }

  return <>
    <div ref={thumbs} className={'prints prints-' + photos.length}>{photos.map((photo, at) => <figure key={photo.src}>
      <button type="button" aria-label={'Enlarge photo ' + (at + 1) + ': ' + photo.alt} onClick={() => open(at)}>
        <Picture still={photo} sizes="(max-width: 899px) 94vw, 56vw" decorative eager /></button>
      <figcaption>{photo.alt}</figcaption>
    </figure>)}</div>
    <dialog ref={dialog} className="viewer" aria-label="Photo viewer" onCancel={(event) => { event.preventDefault(); close(); }}
      onClose={() => thumb(index)?.focus()} onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); step(event.key === 'ArrowLeft' ? -1 : 1); }
      }}>
      <div ref={viewer} className="viewer-body">
        <div className="viewer-bar"><p className="face">{title}</p><div>
          {canFullscreen && <button type="button" aria-label="Fullscreen photo viewer" aria-pressed={fullscreen} onClick={toggleFullscreen}>
            {fullscreen ? <Minimize size={20} /> : <Maximize size={20} />}</button>}
          <button type="button" autoFocus aria-label="Close viewer" onClick={close}><X size={24} /></button></div></div>
        <div className="viewer-stage" onTouchStart={(event) => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
          onTouchEnd={(event) => {
            if (!touch.current) return;
            const x = event.changedTouches[0].clientX - touch.current.x, y = event.changedTouches[0].clientY - touch.current.y;
            touch.current = null;
            if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) step(x < 0 ? 1 : -1);
          }}>
          <div ref={stage} className="viewer-photo" key={active.src} style={{ aspectRatio: active.width + '/' + active.height }}>
            <Picture still={active} sizes="(max-width: 899px) 100vw, 70vw" eager /></div>
        </div>
        <div className="viewer-bar"><button type="button" aria-label="Previous photo" onClick={() => step(-1)}><ArrowLeft size={22} /></button>
          <p aria-live="polite"><b>{index + 1} / {photos.length}</b> <span>{active.alt}.</span> <External href={active.source}>{active.publisher}</External></p>
          <button type="button" aria-label="Next photo" onClick={() => step(1)}><ArrowRight size={22} /></button></div>
        <div className="viewer-strip" role="group" aria-label="Choose a photo">{photos.map((photo, at) => <button type="button" key={photo.src} aria-label={'Photo ' + (at + 1)} aria-pressed={at === index} onClick={() => setIndex(at)}>
          <Picture still={photo} sizes="64px" decorative /></button>)}</div>
      </div>
    </dialog>
  </>;
}
