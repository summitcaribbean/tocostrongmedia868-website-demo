'use client';

import gsap from 'gsap';
import { Maximize, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { albumOf, reelOf } from '@/content/media';
import { Picture } from './picture';

const [jab, beach, sunday, city] = ['wicked-jab', 'beach-to-beach', 'carnival-sunday', 'san-fernando-city-week'].map((slug) => albumOf(slug)!.photos);
// Three screens cut against each other, one column of stills per screen.
const columns = [
  [jab[0], beach[3], sunday[0], city[0]],
  [reelOf('pavement-lime')!.poster, jab[2], beach[2], sunday[1]],
  [beach[1], city[1], reelOf('trini-soca-cruise')!.poster, jab[1]],
];

export function Montage() {
  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [playing, setPlaying] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const wanted = useRef(true);

  useEffect(() => {
    const element = root.current!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    wanted.current = !calm;
    const context = gsap.context(() => {
      const film = gsap.timeline({ repeat: -1, paused: true, onUpdate: () => bar(film.progress()) });
      const bar = gsap.quickSetter('.montage-bar i', 'scaleX');
      timeline.current = film;
      gsap.utils.toArray<HTMLElement>('.montage-column').forEach((column, order) => {
        const cards = gsap.utils.toArray<HTMLElement>('.montage-still', column);
        gsap.set(cards.slice(1), { yPercent: 100 * (order % 2 ? -1 : 1) });
        const from = order % 2 ? -1 : 1;
        [...cards.slice(1), cards[0]].forEach((card, index) => {
          const at = 1.1 + index * 2.6 + order * .34;
          const leaving = cards[index];
          film.fromTo(card, { yPercent: 100 * from }, { yPercent: 0, duration: .95, ease: 'expo.inOut', immediateRender: false }, at)
            .to(leaving, { yPercent: -45 * from, duration: .95, ease: 'expo.inOut' }, at)
            .set(card, { zIndex: index + 2 }, at)
            .fromTo(card.firstElementChild, { scale: 1.16 }, { scale: 1, duration: 2.9, ease: 'power2.out', immediateRender: false }, at);
        });
      });
      film.to({}, { duration: .6 });
    }, element);
    const observer = new IntersectionObserver(([entry]) => {
      setCanFullscreen(document.fullscreenEnabled);
      const run = entry.isIntersecting && wanted.current;
      if (run) timeline.current?.play(); else timeline.current?.pause();
      setPlaying(run);
    }, { threshold: .3 });
    observer.observe(element);
    return () => { observer.disconnect(); context.revert(); };
  }, []);

  function toggle() {
    wanted.current = !playing;
    if (playing) timeline.current?.pause(); else timeline.current?.play();
    setPlaying(!playing);
  }

  return <section className="montage" aria-labelledby="montage-title">
    <div className="wrap montage-head"><h2 id="montage-title" className="face">Photo montage</h2>
      <p>Twelve stills cut together, without sound. The moving footage plays on Instagram.</p></div>
    <div ref={root} className="montage-screen">
      <div className="montage-columns">{columns.map((stills, order) => <div className="montage-column" key={order}>
        {stills.map((still) => <div className="montage-still" key={still.src}><div><Picture still={still} sizes="(max-width: 899px) 50vw, 34vw" /></div></div>)}
      </div>)}</div>
      <div className="montage-bar"><button type="button" onClick={toggle} aria-label={playing ? 'Pause montage' : 'Play montage'}>
        {playing ? <Pause size={20} /> : <Play size={20} />}</button><span aria-hidden="true"><i /></span>
        {canFullscreen && <button type="button" aria-label="Fullscreen montage" onClick={() => {
          if (document.fullscreenElement) void document.exitFullscreen(); else void root.current?.requestFullscreen().catch(() => {});
        }}><Maximize size={20} /></button>}</div>
    </div>
  </section>;
}
