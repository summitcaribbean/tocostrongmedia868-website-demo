'use client';

import Link from 'next/link';
import { ArrowUpRight, Scan, ZoomIn } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { frames } from '@/content/editorial';
import { ExternalSource, StillImage } from './presentation';

const center = { x: 50, y: 40 };
const clamp = (value: number) => Math.min(100, Math.max(0, value));
const keys: Record<string, [number, number]> = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] };

export function BehindFrame() {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [guide, setGuide] = useState(true);
  const [position, setPosition] = useState(center);
  const drag = useRef<{ x: number; y: number; origin: typeof center } | null>(null);
  const reduce = useReducedMotion();
  const frame = frames[index];

  return <section className={'frame-lab palette-' + frame.palette} aria-labelledby="frame-title"><div className="shell">
    <header className="frame-heading"><h2 id="frame-title">Behind the <em>frame.</em></h2><p>Choose a photograph and move in closer. Use touch, a pointer or the arrow keys to reframe the image.</p></header>
    <div className="frame-workbench">
      <div className={'frame-preview ' + (zoom ? 'is-zoomed' : '')} tabIndex={zoom ? 0 : undefined}
        aria-label={zoom ? 'Zoomed photograph. Drag or use arrow keys to pan.' : undefined} role={zoom ? 'group' : undefined}
        onPointerDown={(event) => {
          if (!zoom || event.button !== 0) return;
          drag.current = { x: event.clientX, y: event.clientY, origin: position };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          const { x, y, origin } = drag.current;
          setPosition({ x: clamp(origin.x - (event.clientX - x) * .24), y: clamp(origin.y - (event.clientY - y) * .24) });
        }}
        onLostPointerCapture={() => { drag.current = null; }}
        onKeyDown={(event) => {
          const move = keys[event.key];
          if (!zoom || !move) return;
          event.preventDefault();
          setPosition((point) => ({ x: clamp(point.x + move[0]), y: clamp(point.y + move[1]) }));
        }}>
        <motion.div className="frame-cut" key={frame.still.src} initial={reduce ? false : { clipPath: 'inset(0 21% 0 0)' }}
          animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: reduce ? 0 : .32 }}>
          <div className="frame-scale" style={{ transform: zoom ? 'scale(1.65)' : undefined, transformOrigin: position.x + '% ' + position.y + '%' }}>
            <StillImage still={frame.still} sizes="(max-width: 750px) 92vw, 60vw" />
          </div>
        </motion.div>
        {guide && <span className="frame-guide" aria-hidden="true"><i /><i /><i /><i /><b>+</b></span>}
      </div>
      <div className="frame-note">
        <p className="eyebrow">{frame.context} / Photograph</p><h3 aria-live="polite">{frame.title}</h3><p>{frame.detail}</p>
        <div className="action-row">
          <button type="button" className="toggle-button" aria-pressed={zoom} onClick={() => { setZoom(!zoom); setPosition(center); }}><ZoomIn size={17} /> Zoom</button>
          <button type="button" className="toggle-button" aria-pressed={guide} onClick={() => setGuide(!guide)}><Scan size={17} /> Frame guide</button>
        </div>
        <Link href={frame.href} className="text-link">Open the collection <ArrowUpRight size={16} /></Link>
        <ExternalSource href={frame.still.source}>Photo source</ExternalSource>
      </div>
    </div>
    <div className="frame-strip" role="group" aria-label="Photograph frame selector">{frames.map((entry, position) =>
      <button type="button" key={entry.title} aria-pressed={index === position} onClick={() => { setIndex(position); setPosition(center); }}>
        <span><StillImage still={entry.still} decorative sizes="(max-width: 700px) 25vw, 24vw" /></span><b>{entry.title}</b>
      </button>)}</div>
  </div></section>;
}
