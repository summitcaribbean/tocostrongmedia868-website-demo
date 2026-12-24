'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Film, Play, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalSource, StillImage } from './presentation';
import { FilmPlayer } from './film';
import type { Reel, Still } from '@/content/media';

const reelPalettes = ['plum', 'lagoon', 'clay', 'lagoon', 'plum', 'clay'];

export function ScreeningRoom({ reels, compact = false }: { reels: readonly Reel[]; compact?: boolean }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const selectedHeading = useRef<HTMLHeadingElement>(null);
  const active = reels[index];
  const sideOrder = [...reels.slice(index + 1), ...reels.slice(0, index)];
  const left = sideOrder.slice(0, Math.ceil(sideOrder.length / 2));
  const right = sideOrder.slice(left.length);

  function thumbs(items: Reel[]) {
    return items.map((reel) => <button type="button" className="screen-thumb" key={reel.slug} onClick={(event) => {
      setIndex(reels.indexOf(reel));
      if (event.detail === 0) requestAnimationFrame(() => selectedHeading.current?.focus({ preventScroll: true }));
    }}
      aria-label={'Select ' + reel.title}><span><StillImage still={reel.poster} sizes="(max-width: 750px) 104px, 225px" decorative /></span>
      <strong>{reel.title}</strong></button>);
  }

  return <section className={'screening palette-' + reelPalettes[index % reelPalettes.length]} aria-labelledby="screen-title">
    <div className="shell">
      <div className="screen-heading"><div><p className="eyebrow">Reels from the feed</p><h2 id="screen-title">The screening <em>room.</em></h2></div>
        <p>Choose a reel to bring its cover into focus. Follow the original publication to watch on Instagram.</p></div>
      <div className="screen-wall">
        <div className="screen-sidebar">{thumbs(left)}</div>
        <div className="screen-main">
          <motion.div key={active.slug} className="screen-monitor" initial={reduce ? false : { clipPath: 'inset(0 14% 0 14%)' }}
            animate={{ clipPath: 'inset(0 0% 0 0%)' }} transition={{ duration: reduce ? 0 : .37, ease: [.2,.67,.2,1] }}>
            {active.file ? <FilmPlayer film={active.file} title={active.title} /> :
              <StillImage still={active.poster} sizes="(max-width: 750px) 59vw, 420px" fit="contain" />}
          </motion.div>
          <div className="screen-information"><div><p className="eyebrow">{active.category} / {active.poster.publisher}</p>
            <h3 ref={selectedHeading} tabIndex={-1} aria-live="polite">{active.title}</h3></div>
            <div className="screen-actions">
              <ExternalSource href={active.poster.source} button><Play size={14} aria-hidden="true" /> Watch on Instagram</ExternalSource>
              <Link href={'/videos/' + active.slug} className="text-link">Reel details <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
        <div className="screen-sidebar">{thumbs(right)}</div>
      </div>
      <div className="screen-nav">
        <button className="icon-button" type="button" aria-label="Previous reel" onClick={() => setIndex((index + reels.length - 1) % reels.length)}><ArrowLeft size={19} /></button>
        <span>{index + 1} / {reels.length}</span>
        <button className="icon-button" type="button" aria-label="Next reel" onClick={() => setIndex((index + 1) % reels.length)}><ArrowRight size={19} /></button>
        {compact && <Link href="/videos" className="text-link">All videos <ArrowUpRight size={17} /></Link>}
      </div>
    </div>
  </section>;
}

export function PhotoMontage({ frames }: { frames: readonly Still[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [play, setPlay] = useState(false);
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!play) return;
    const timer = window.setTimeout(() => {
      if (index === frames.length - 1) setPlay(false);
      else setIndex(index + 1);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [play, index, frames.length]);

  return <>
    <button ref={trigger} className="text-link montage-tripwire" type="button" onClick={() => {
      setIndex(0); setPlay(!reduce); dialog.current?.showModal();
    }}><Film size={18} /> Open silent photo montage <Expand size={16} /></button>
    <dialog className="lightbox montage-dialog" ref={dialog} aria-labelledby="montage-title"
      onClose={() => { setPlay(false); trigger.current?.focus(); }}>
      <div className="lightbox-body">
        <div className="lightbox-bar"><div><h2 id="montage-title">Silent photo montage</h2><p>A sequence of still photographs</p></div>
          <button type="button" className="icon-button" autoFocus aria-label="Close montage" onClick={() => dialog.current?.close()}><X size={23} /></button></div>
        <div className="montage-image">
          <motion.div key={index} className="absolute inset-0" initial={reduce ? false : { clipPath: 'inset(0 34% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: reduce ? 0 : .22 }}>
            <StillImage still={frames[index]} sizes="90vw" fit="contain" />
          </motion.div>
        </div>
        <div className="lightbox-bar montage-controls">
          <button type="button" className="icon-button" aria-label="Previous montage frame" onClick={() => { setPlay(false); setIndex((index + frames.length - 1) % frames.length); }}><ArrowLeft size={20} /></button>
          <button type="button" className="toggle-button" onClick={() => { if (!play && index === frames.length - 1) setIndex(0); setPlay(!play); }}>{play ? 'Pause' : 'Play montage'}</button>
          <span aria-live="polite">{index + 1} / {frames.length}</span>
          <ExternalSource href={frames[index].source}>Photo source</ExternalSource>
          <button type="button" className="icon-button" aria-label="Next montage frame" onClick={() => { setPlay(false); setIndex((index + 1) % frames.length); }}><ArrowRight size={20} /></button>
        </div>
      </div>
    </dialog>
  </>;
}
