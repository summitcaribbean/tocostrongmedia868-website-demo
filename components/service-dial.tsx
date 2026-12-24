'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { services } from '@/content/editorial';
import { ExternalSource, StillImage } from './presentation';

export function ServiceDial() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const active = services[index];

  return <section className={'service-dial palette-' + active.palette} aria-labelledby="services-options">
    <div className="shell service-layout">
      <div className="service-content"><h2 id="services-options">Choose your coverage</h2>
        <div className="service-selector" role="group" aria-label="Media services">
          {services.map((service, position) => <button key={service.slug} type="button" aria-pressed={index === position}
            onClick={() => setIndex(position)} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setIndex(position); }}>
            {service.title}<ArrowUpRight size={22} /></button>)}
        </div>
        <motion.div key={active.slug} initial={reduce ? false : { y: 9 }} animate={{ y: 0 }} transition={{ duration: .22 }}>
          <p>{active.detail}</p>
          <div className="action-row">
            <Link href={'/inquire?service=' + active.slug} className="button button-accent">Request a quote <ArrowUpRight size={17} /></Link>
            <Link href={active.sample} className="text-link">{active.sampleLabel} <ArrowUpRight size={17} /></Link>
          </div>
        </motion.div>
      </div>
      <div className="service-print"><motion.div className="service-dial-image" key={active.slug}
        initial={reduce ? false : { clipPath: 'inset(0 0 24% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: .33 }}>
        <StillImage still={active.still} sizes="(max-width: 700px) 88vw, 45vw" />
      </motion.div><ExternalSource href={active.still.source}>{active.still.publisher}</ExternalSource></div>
    </div>
  </section>;
}
