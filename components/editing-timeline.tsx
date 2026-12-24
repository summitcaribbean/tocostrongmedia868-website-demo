'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalSource, StillImage } from './presentation';
import { FilmPlayer } from './film';
import type { Film, Still } from '@/content/media';

export type Moment = { title: string; context: string; detail: string; still: Still; film?: Film };

export function EditingTimeline({ moments }: { moments: readonly Moment[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const active = moments[index];
  const count = moments.length;
  const step = (delta: number) => setIndex((current) => (current + delta + count) % count);
  return <div className="editing-timeline" data-expand>
    <div className="edit-monitor">
      <motion.div key={active.title} className="edit-picture" initial={{ opacity: reduce ? 1 : 0.7, scale: reduce ? 1 : 1.035 }}
        animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduce ? 0 : 0.27 }}>
        {active.film ? <FilmPlayer film={active.film} title={active.title} /> :
          <StillImage still={active.still} sizes="(max-width: 770px) 90vw, 50vw" />}
      </motion.div>
      <div className="edit-readout">
        <p className="eyebrow">{active.context}</p>
        <h3 aria-live="polite">{active.title}</h3>
        <p>{active.detail}</p>
        <ExternalSource href={active.still.source}>Original Instagram post</ExternalSource>
      </div>
    </div>
    <div className="edit-controls">
      <button type="button" className="icon-button" aria-label="Previous timeline moment" onClick={() => step(-1)}><ArrowLeft size={20} /></button>
      <label className="edit-range"><span className="sr-only">Scrub through the edit</span>
        <input type="range" min={0} max={count - 1} value={index} aria-valuetext={active.title}
          onChange={(event) => setIndex(event.currentTarget.valueAsNumber)} />
      </label>
      <span className="edit-count" aria-hidden="true">{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
      <button type="button" className="icon-button" aria-label="Next timeline moment" onClick={() => step(1)}><ArrowRight size={20} /></button>
    </div>
    <div className="edit-strip" role="group" aria-label="Timeline moments">
      {moments.map((moment, position) => <button type="button" key={moment.title} aria-pressed={position === index}
        onClick={() => setIndex(position)}>
        <span className="edit-thumb"><StillImage still={moment.still} sizes="200px" decorative /></span>
        <span>{String(position + 1).padStart(2, '0')} <strong>{moment.title}</strong></span>
      </button>)}
    </div>
  </div>;
}
