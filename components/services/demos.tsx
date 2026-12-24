'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { albumOf, reelOf } from '@/content/media';
import { Picture } from '../picture';

const sunday = albumOf('carnival-sunday')!.photos, beach = albumOf('beach-to-beach')!.photos, jab = albumOf('wicked-jab')!.photos, city = albumOf('san-fernando-city-week')!.photos;
const lime = reelOf('pavement-lime')!.poster, glow = reelOf('glow-edition')!.poster, cruise = reelOf('trini-soca-cruise')!.poster, mas = reelOf('carnival-sunday')!.poster;

/** Photography: choose a print and the shutter opens on it. */
export function ShutterTable() {
  const prints = [sunday[0], beach[3], jab[0], city[1], beach[2]];
  const [active, setActive] = useState(0);
  return <div className="shutter-table">
    <div className="shutter-main" key={active}><Picture still={prints[active]} sizes="(max-width: 899px) 94vw, 46vw" eager /></div>
    <div className="shutter-prints" role="group" aria-label="Choose a photograph">{prints.map((still, index) =>
      <button type="button" key={still.src} aria-label={still.alt} aria-pressed={index === active} onClick={() => setActive(index)}><Picture still={still} sizes="(max-width: 899px) 20vw, 10vw" decorative /></button>)}</div>
  </div>;
}

/** Videography: how an event is planned as a sequence. Stills, presented as a storyboard. */
export function Storyboard() {
  const shots = [
    { still: beach[0], shot: 'Open wide', note: 'Set the place. The road, the light, the size of the crowd.', zoom: 1 },
    { still: mas, shot: 'Meet someone', note: 'One face looks straight down the lens and the story has a lead.', zoom: 1.35 },
    { still: sunday[1], shot: 'Go close', note: 'Beads, sweat, hands. Detail is what people remember.', zoom: 1.9 },
    { still: glow, shot: 'Lift the energy', note: 'Hands go up. The cuts get quicker.', zoom: 1.2 },
    { still: lime, shot: 'The peak', note: 'The moment everybody will send to somebody.', zoom: 1.25 },
    { still: cruise, shot: 'Leave smiling', note: 'End on a face, then the name of the next event.', zoom: 1.3 },
  ];
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // Walks through the six shots once when the board comes into view, then waits for the visitor.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      [1, 2, 3, 4, 5].forEach((index) => timers.push(window.setTimeout(() => { if (!touched.current) setActive(index); }, index * 800)));
    }, { threshold: .55 });
    observer.observe(root.current!);
    return () => { observer.disconnect(); timers.forEach(window.clearTimeout); };
  }, []);

  return <div ref={root} className="storyboard">{shots.map(({ still, shot, note, zoom }, index) =>
    <button type="button" key={shot} className={index === active ? 'is-on' : undefined} aria-pressed={index === active}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') { touched.current = true; setActive(index); } }}
      onFocus={(event) => { if (event.target.matches(':focus-visible')) { touched.current = true; setActive(index); } }} onClick={() => { touched.current = true; setActive(index); }}
      style={{ '--fx': still.focus[0] * 100 + '%', '--fy': still.focus[1] * 100 + '%', '--zoom': zoom } as CSSProperties}>
      <span><Picture still={still} sizes="(max-width: 899px) 46vw, 30vw" decorative /></span><strong>{index + 1}. {shot}</strong><em>{note}</em></button>)}</div>;
}

/** Combined coverage: one event, two outputs, with a handle to move between them. */
export function SplitCoverage() {
  const [at, setAt] = useState(52);
  return <div className="split" style={{ '--at': at + '%' } as CSSProperties}>
    <div className="split-side split-stills" aria-hidden="true">{[beach[3], beach[2], beach[0], beach[4]].map((still) => <span key={still.src}><Picture still={still} sizes="(max-width: 899px) 50vw, 32vw" decorative /></span>)}</div>
    <div className="split-side split-reel" aria-hidden="true">{[beach[0], beach[1], beach[2]].map((still, index) => <span key={still.src} style={{ '--fx': still.focus[0] * 100 + '%', '--fy': still.focus[1] * 100 + '%', '--zoom': [1.2, 1.7, 2.1][index] } as CSSProperties}><Picture still={still} sizes="(max-width: 899px) 40vw, 26vw" decorative /></span>)}</div>
    <b className="split-label split-left face" aria-hidden="true">The gallery</b><b className="split-label split-right face" aria-hidden="true">The reel cut</b>
    <span className="split-handle" aria-hidden="true" />
    <input type="range" min={6} max={94} value={at} onChange={(event) => setAt(Number(event.target.value))} aria-label="Move between the gallery and the reel cut"
      aria-valuetext={at > 50 ? 'Mostly the gallery' : 'Mostly the reel cut'} />
  </div>;
}

/** Promotion: one photograph recropped for each place it has to work. */
export function FormatDesk() {
  const formats = [
    { name: 'Post', ratio: 4 / 5, note: 'Fills the feed without losing the face.' },
    { name: 'Story', ratio: 9 / 16, note: 'Full height, with room for a date and a link.' },
    { name: 'Square', ratio: 1, note: 'Works in a grid, a group chat or a ticket page.' },
    { name: 'Banner', ratio: 16 / 9, note: 'Wide enough for an event page or a screen at the venue.' },
  ];
  const [active, setActive] = useState(0);
  const { ratio, note, name } = formats[active];
  return <div className="format-desk">
    <div className="format-board"><div className="format-ghost" aria-hidden="true"><Picture still={mas} sizes="(max-width: 899px) 80vw, 40vw" decorative /></div>
      <div className="format-crop" style={{ '--ratio': ratio } as CSSProperties}><Picture still={mas} sizes="(max-width: 899px) 90vw, 46vw" /></div></div>
    <div className="format-tabs-row" role="group" aria-label="Format">{formats.map((format, index) =>
      <button type="button" key={format.name} aria-pressed={index === active} onClick={() => setActive(index)}><i style={{ aspectRatio: String(format.ratio) }} aria-hidden="true" />{format.name}</button>)}</div>
    <p aria-live="polite"><strong>{name}.</strong> {note}</p>
  </div>;
}
