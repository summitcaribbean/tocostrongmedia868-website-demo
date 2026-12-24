'use client';

import { ArrowLeft, ArrowRight, Crosshair, Maximize, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { ExternalSource, StillImage } from './presentation';
import type { Still } from '@/content/media';

export function PhotoGallery({ photos }: { photos: readonly Still[] }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const touch = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const active = photos[index];

  function step(delta: number) {
    setIndex((current) => (current + delta + photos.length) % photos.length);
  }
  return <>
    <div className="photo-grid">{photos.map((photo, position) => <figure key={photo.src}>
      <button type="button" className="photo-thumb" aria-label={'Enlarge photo ' + (position + 1) + ': ' + photo.alt}
        onClick={(event) => {
          opener.current = event.currentTarget;
          setIndex(position);
          dialog.current?.showModal();
        }}>
        <StillImage still={photo} sizes="(max-width: 600px) 46vw, (max-width: 1000px) 45vw, 31vw" fit="contain" decorative />
        <span className="media-action"><Maximize size={19} aria-hidden="true" /></span>
      </button>
      <figcaption>{photo.alt}. <ExternalSource href={photo.source}>Source</ExternalSource></figcaption>
    </figure>)}</div>
    <dialog className="lightbox" aria-labelledby="lightbox-title" ref={dialog}
      onClose={() => opener.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className="lightbox-body">
        <div className="lightbox-bar"><h2 id="lightbox-title">Photo viewer</h2>
          <button autoFocus type="button" className="icon-button" aria-label="Close viewer" onClick={() => dialog.current?.close()}><X size={24} /></button></div>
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

const centre = { x: 50, y: 40 };
const limit = (position: number) => Math.min(100, Math.max(0, position));

export function Viewfinder({ photos }: { photos: readonly Still[] }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [overlay, setOverlay] = useState(true);
  const [position, setPosition] = useState(centre);
  const drag = useRef<{ x: number; y: number; origin: typeof centre } | null>(null);
  const reduce = useReducedMotion();
  const photo = photos[index];

  function step(delta: number) {
    setIndex((current) => (current + delta + photos.length) % photos.length);
    setPosition(centre);
  }

  return <div className="viewfinder">
    <div className={'finder-frame' + (zoom ? ' finder-zoom' : '')} tabIndex={zoom ? 0 : undefined}
      aria-label={zoom ? 'Zoomed image. Use arrow keys or drag to pan.' : undefined}
      role={zoom ? 'group' : undefined}
      onKeyDown={(event) => {
        const moves: Record<string, [number, number]> = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] };
        const movement = moves[event.key];
        if (!zoom || !movement) return;
        event.preventDefault();
        setPosition((current) => ({ x: limit(current.x + movement[0]), y: limit(current.y + movement[1]) }));
      }}
      onPointerDown={(event) => {
        if (!zoom || event.button !== 0) return;
        drag.current = { x: event.clientX, y: event.clientY, origin: position };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!drag.current) return;
        const { x, y, origin } = drag.current;
        setPosition({ x: limit(origin.x - (event.clientX - x) * 0.22), y: limit(origin.y - (event.clientY - y) * 0.22) });
      }}
      onLostPointerCapture={() => { drag.current = null; }}>
      <motion.div className="finder-image" key={photo.src} initial={{ opacity: reduce ? 1 : 0.5 }} animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0 : 0.25 }}
        style={{ transform: zoom ? 'scale(1.65)' : undefined, transformOrigin: position.x + '% ' + position.y + '%' }}>
        <StillImage still={photo} sizes="(max-width: 780px) 90vw, 55vw" />
      </motion.div>
      {overlay && <div aria-hidden="true" className="finder-overlay"><i /><i /><i /><i /><Crosshair size={24} /></div>}
    </div>
    <div className="finder-toolbar">
      <div className="finder-nav">
        <button type="button" className="icon-button" onClick={() => step(-1)} aria-label="Previous viewfinder image"><ArrowLeft size={19} /></button>
        <span aria-live="polite">{String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span>
        <button type="button" className="icon-button" onClick={() => step(1)} aria-label="Next viewfinder image"><ArrowRight size={19} /></button>
      </div>
      <div className="finder-nav">
        <button type="button" className="toggle-button" aria-pressed={zoom} onClick={() => { setZoom(!zoom); setPosition(centre); }}>Zoom</button>
        <button type="button" className="toggle-button" aria-pressed={overlay} onClick={() => setOverlay(!overlay)}>Frame</button>
      </div>
    </div>
    <p className="finder-caption">{photo.alt}. <ExternalSource href={photo.source}>Source</ExternalSource></p>
  </div>;
}
