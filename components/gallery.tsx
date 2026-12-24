'use client';

import { ArrowLeft, ArrowRight, Maximize, Minimize, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { ExternalSource, StillImage } from './presentation';
import type { Still } from '@/content/media';

export function PhotoGallery({ photos }: { photos: readonly Still[] }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewer = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const touch = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const active = photos[index];

  useEffect(() => {
    const update = () => setFullscreen(document.fullscreenElement === viewer.current);
    document.addEventListener('fullscreenchange', update);
    return () => document.removeEventListener('fullscreenchange', update);
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await viewer.current?.requestFullscreen();
    } catch { /* The modal remains available if fullscreen is denied by the browser. */ }
  }

  function step(delta: number) {
    setIndex((current) => (current + delta + photos.length) % photos.length);
  }
  return <>
    <div className="photo-grid">{photos.map((photo, position) => <figure key={photo.src}>
      <button type="button" className="photo-thumb" aria-label={'Enlarge photo ' + (position + 1) + ': ' + photo.alt}
        onClick={(event) => {
          opener.current = event.currentTarget;
          setIndex(position);
          setCanFullscreen(document.fullscreenEnabled);
          dialog.current?.showModal();
        }}>
        <StillImage still={photo} sizes="(max-width: 600px) 46vw, (max-width: 1000px) 45vw, 31vw" fit="contain" decorative />
        <span className="media-action"><Maximize size={19} aria-hidden="true" /></span>
      </button>
      <figcaption>{photo.alt}. <ExternalSource href={photo.source}>Source</ExternalSource></figcaption>
    </figure>)}</div>
    <dialog className="lightbox" aria-labelledby="lightbox-title" ref={dialog}
      onClose={() => {
        if (document.fullscreenElement === viewer.current) void document.exitFullscreen().catch(() => {});
        opener.current?.focus();
      }} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className="lightbox-body" ref={viewer}>
        <div className="lightbox-bar"><h2 id="lightbox-title">Photo viewer</h2>
          <div className="action-row">{canFullscreen && <button type="button" className="icon-button" aria-label="Fullscreen photo viewer"
            aria-pressed={fullscreen} onClick={toggleFullscreen}>{fullscreen ? <Minimize size={20} /> : <Maximize size={20} />}</button>}
          <button autoFocus type="button" className="icon-button" aria-label="Close viewer" onClick={() => dialog.current?.close()}><X size={24} /></button></div></div>
        <div className="lightbox-photo" onTouchStart={(event) => { touch.current = event.touches[0].clientX; }}
          onTouchEnd={(event) => {
            if (touch.current === null) return;
            const delta = event.changedTouches[0].clientX - touch.current;
            touch.current = null;
            if (Math.abs(delta) > 45) step(delta < 0 ? 1 : -1);
          }}>
          <motion.div key={active.src} className="absolute inset-0" initial={{ opacity: reduce ? 1 : 0.65 }}
            animate={{ opacity: 1 }} transition={{ duration: reduce ? 0 : 0.2 }}>
            <StillImage still={active} sizes="(max-width: 600px) 95vw, 68vw" fit="contain" />
          </motion.div>
        </div>
        <div className="lightbox-bar"><button type="button" className="icon-button" aria-label="Previous photo" onClick={() => step(-1)}><ArrowLeft size={21} /></button>
          <p aria-live="polite">{index + 1} / {photos.length} <span className="lightbox-caption">{active.alt}</span></p>
          <button type="button" className="icon-button" aria-label="Next photo" onClick={() => step(1)}><ArrowRight size={21} /></button></div>
      </div>
    </dialog>
  </>;
}
