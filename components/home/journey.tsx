'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { eventOf } from '@/content/events';
import { albumOf, reelOf, type Still } from '@/content/media';
import { Board, type BoardName } from '../board';
import { Picture } from '../picture';
import { ButtonLink } from '../ui';

type Scene = { id: string; label: string; board: BoardName; copy: string; href: string; action: string; field: string; ink: 'light' | 'dark'; stills: Still[];
  /** Where the next scene waits inside this one, as a share of the stage: desktop, then phone. */
  door: [number, number, number, number] };

const jab = albumOf('wicked-jab')!.photos, beach = albumOf('beach-to-beach')!.photos, sunday = albumOf('carnival-sunday')!.photos;

const scenes: Scene[] = [
  { id: 'jouvert', label: 'J’ouvert', board: 'jouvert', field: '#120b07', ink: 'light', door: [.155, .27, .115, .47],
    copy: 'It starts in the dark, with mud. Shades on, music up, and a camera close enough to catch the drips.',
    href: '/albums/wicked-jab', action: 'Open Wicked Jab', stills: [jab[0], jab[2]] },
  { id: 'road', label: 'The road', board: 'road', field: eventOf('beach-to-beach').field, ink: 'light', door: [.845, .235, .885, .47],
    copy: 'Then the sun comes up and the mas takes over. Monday wear, feathers and fans from Store Bay to Pigeon Point.',
    href: '/albums/beach-to-beach', action: 'Open Beach to Beach', stills: [beach[0], sunday[0], beach[3]] },
  { id: 'lime', label: 'The lime', board: 'lime', field: eventOf('pavement-lime').field, ink: 'dark', door: [.14, .255, .105, .47],
    copy: 'Somebody parks a sound system by Pelican Plaza and the pavement fills up. Pavement Lime, Crown Point.',
    href: '/videos/pavement-lime', action: 'See Pavement Lime', stills: [reelOf('pavement-lime')!.poster] },
  { id: 'boat', label: 'The boat', board: 'boat', field: eventOf('glow-edition').field, ink: 'light', door: [0, 0, 0, 0],
    copy: 'Last stop, the water. Promo reels for the cruises sailing on Harbour Master in January and February.',
    href: '/videos/trini-soca-cruise', action: 'See the cruise reels', stills: [reelOf('trini-soca-cruise')!.poster, reelOf('glow-edition')!.poster] },
];

const START = .17;

export function Journey() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const element = section.current!;
    const media = gsap.matchMedia();
    media.add({ motion: '(prefers-reduced-motion: no-preference)', phone: '(max-width: 899px)', always: '(min-width: 0px)' }, (context) => {
      const { motion, phone } = context.conditions as { motion: boolean; phone: boolean };
      setStill(!motion);
      if (!motion) return;
      const stage = element.querySelector<HTMLElement>('.journey-stage')!;
      const layers = gsap.utils.toArray<HTMLElement>('.scene', element);
      const start = phone ? .15 : START;
      const spots = scenes.map(({ door }) => (phone ? [door[2], door[3]] : [door[0], door[1]]));
      // One long camera move. Each scene waits as a small picture inside the last, then grows until it is the whole world.
      const place = (progress: number) => {
        const travel = scenes.length - 1;
        const at = Math.min(travel, progress * travel);
        const index = Math.min(travel - 1, Math.floor(at));
        const local = at - index;
        const hold = .24;
        const raw = gsap.utils.clamp(0, 1, (local - hold) / (1 - hold));
        const eased = raw < .5 ? 4 * raw ** 3 : 1 - (-2 * raw + 2) ** 3 / 2;
        const scale = start ** (1 - eased);
        layers.forEach((layer, order) => {
          const visible = order === index || order === index + 1 || (order === index + 2 && eased > .6);
          layer.style.visibility = visible ? 'visible' : 'hidden';
          if (!visible) return;
          const width = stage.clientWidth, height = stage.clientHeight;
          const [dx, dy] = spots[index];
          // The fixed point of a zoom that carries the doorway from its resting box to the full stage.
          const originX = (dx - start / 2) / (1 - start) * width, originY = (dy - start / 2) / (1 - start) * height;
          let s = 1, x = 0, y = 0;
          if (order === index) { s = scale / start; x = originX * (1 - s); y = originY * (1 - s); }
          else {
            s = scale; x = originX * (1 - s); y = originY * (1 - s);
            if (order === index + 2) {
              const [nx, ny] = spots[index + 1];
              x += (nx - start / 2) * width * s; y += (ny - start / 2) * height * s; s *= start;
            }
          }
          layer.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
          layer.style.setProperty('--edge', String(order === index ? 0 : (1 - Math.min(1, s)) / s));
          layer.style.setProperty('--drift', String(order === index ? eased + local : eased - 1));
        });
        setActive(eased > .55 ? index + 1 : index);
      };
      place(0);
      const camera = { progress: 0 };
      const ease = gsap.quickTo(camera, 'progress', { duration: .55, ease: 'power3.out', onUpdate: () => place(camera.progress) });
      const trigger = ScrollTrigger.create({ trigger: element, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true,
        onUpdate: (self) => ease(self.progress), onRefresh: (self) => { camera.progress = self.progress; place(self.progress); } });
      return () => { trigger.kill(); gsap.killTweensOf(camera); layers.forEach((layer) => { layer.removeAttribute('style'); }); };
    });
    return () => media.revert();
  }, []);

  function go(index: number) {
    const element = section.current!;
    if (still) { element.querySelectorAll('.scene')[index].scrollIntoView(); return; }
    const top = element.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (element.offsetHeight - innerHeight) * (index / (scenes.length - 1)) + (index < scenes.length - 1 ? 24 : 0), behavior: 'smooth' });
  }

  return <section ref={section} className="journey" aria-labelledby="journey-title">
    <h2 id="journey-title" className="sr-only">From J’ouvert to the last boat</h2>
    <div className="journey-stage">
      {scenes.map(({ id, board, copy, href, action, field, ink, stills }, index) =>
        <article key={id} className={'scene scene-' + id + ' ink-' + ink} style={{ '--field': field } as CSSProperties} inert={!still && active !== index}
          aria-label={scenes[index].label}>
          {stills.map((photo, order) => <div key={photo.src} className={'scene-panel panel-' + (order + 1)}
            style={{ '--ox': photo.focus[0] * 100 + '%', '--oy': photo.focus[1] * 55 + '%' } as CSSProperties}>
            <div><Picture still={photo} sizes="(max-width: 899px) 90vw, 48vw" /></div></div>)}
          <div className="scene-copy"><Board name={board} as="h3" />
            <p>{copy}</p><ButtonLink tone={ink === 'dark' ? 'ink' : 'gold'} href={href}>{action}</ButtonLink></div>
        </article>)}
      <nav className={'journey-nav ink-' + scenes[active].ink} aria-label="Jump to a scene">{scenes.map(({ id, label }, index) =>
        <button type="button" key={id} aria-current={active === index ? 'step' : undefined} onClick={() => go(index)}>{label}</button>)}</nav>
    </div>
  </section>;
}
