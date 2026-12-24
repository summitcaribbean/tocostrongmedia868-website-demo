'use client';

import gsap from 'gsap';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { eventOf } from '@/content/events';
import { albumOf, reelOf, type Still } from '@/content/media';
import { Board } from '../board';
import { ButtonLink } from '../ui';
import { BLADES, drawIris, placeBlades, type Blade, type Iris, type Placement } from './iris';

const shots: { still: Still; event: ReturnType<typeof eventOf>; zoom: number;
  /** How the camera reframes for this event: shift in hole radii, size and turn of the blades. */
  frame: [number, number, number, number] }[] = [
  { event: eventOf('carnival-sunday'), still: albumOf('carnival-sunday')!.photos[1], zoom: 1.2, frame: [0, 0, 1, 0] },
  { event: eventOf('pavement-lime'), still: reelOf('pavement-lime')!.poster, zoom: 1.36, frame: [-.08, .04, 1.06, .16] },
  { event: eventOf('beach-to-beach'), still: albumOf('beach-to-beach')!.photos[2], zoom: 1.5, frame: [.1, -.02, .94, -.12] },
  { event: eventOf('san-fernando-city-week'), still: albumOf('san-fernando-city-week')!.photos[1], zoom: 1.6, frame: [-.02, .05, 1.02, .24] },
];

// Clockwise from the right: violet blades on the right of the opening, blue on the left, like the badge.
const bladeSet: { src: string; focus: readonly [number, number]; fill: string }[] = [
  { src: 'jab-03-violet', focus: [.45, .2], fill: '#2a2150' },
  { src: 'trini-soca-cruise-violet', focus: [.44, .23], fill: '#2a2150' },
  { src: 'jab-01-blue', focus: [.51, .19], fill: '#0c3d55' },
  { src: 'carnival-sunday-blue', focus: [.48, .27], fill: '#0c3d55' },
  { src: 'beach-04-blue', focus: [.5, .24], fill: '#0c3d55' },
  { src: 'city-02-blue', focus: [.46, .21], fill: '#0c3d55' },
  { src: 'glow-edition-violet', focus: [.57, .34], fill: '#2a2150' },
  { src: 'beach-01-violet', focus: [.58, .15], fill: '#2a2150' },
];

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const photos = useRef<HTMLDivElement>(null);
  const shutter = useRef<((next: number) => void) | null>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const current = useRef(0);

  useEffect(() => {
    const element = section.current!, surface = canvas.current!, stack = photos.current!;
    const context = surface.getContext('2d')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const waiting = document.documentElement.dataset.intro === 'play';
    const blades: Blade[] = bladeSet.map(({ focus, fill }) => ({ image: null, focus, fill }));
    const state = { x: 0, y: 0, r: 0, rot: 0, zoom: 1, px: 0, py: 0 };
    let rest: Iris = { x: 0, y: 0, r: 0, rot: 0 };
    let places: Placement[] = [];
    let width = 0, height = 0, queued = 0, settled = !waiting, alive = true;

    // The zoom at which the first photograph fills the whole window with the eyes centred.
    const cover = () => {
      const { still: { focus: [fx, fy], width: w, height: h }, zoom } = shots[0];
      const across = rest.r * 2 * zoom, down = across * h / w, lift = rest.r * .11;
      return 1.05 * Math.max(width / 2 / (across * Math.min(fx, 1 - fx)), height / 2 / (down * fy - lift), height / 2 / (down * (1 - fy) + lift));
    };

    function render() {
      queued = 0;
      const ratio = Math.min(devicePixelRatio || 1, width < 700 ? 2 : 1.75);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawIris(context, { ...state, x: state.x + state.px * 14, y: state.y + state.py * 10 }, rest, blades, places, width, height,
        [state.px * -10, state.py * -8]);
      // While the blades are still closing in, the photograph stays large enough to reach them.
      const zoom = settled ? Math.max(state.zoom, Math.min(cover(), state.r / rest.r * .98)) : state.zoom;
      stack.style.transform = `translate3d(${state.x - rest.x - state.px * 16}px, ${state.y - rest.y - state.py * 12}px, 0) scale(${zoom})`;
    }
    const draw = () => { if (!queued) queued = requestAnimationFrame(render); };
    // Seen through the lens, the eyes sit at the centre of the glass.
    const wide = (zoom: number) => ({ x: width / 2, y: height / 2 + rest.r * .27 * zoom, r: Math.hypot(width, height) * 1.2, rot: rest.rot - .6, zoom });

    function measure() {
      const box = element.getBoundingClientRect();
      const style = getComputedStyle(element.querySelector('.hero-probe')!);
      width = box.width; height = box.height;
      const ratio = Math.min(devicePixelRatio || 1, width < 700 ? 2 : 1.75);
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      rest = { x: parseFloat(style.left), y: parseFloat(style.top), r: parseFloat(style.width) / 2, rot: -.2 };
      stack.style.transformOrigin = rest.x + 'px ' + rest.y + 'px';
      places = placeBlades(rest, blades, width, height);
      if (settled) { const [dx, dy, size, turn] = shots[current.current].frame;
        Object.assign(state, { x: rest.x + dx * rest.r, y: rest.y + dy * rest.r, r: rest.r * size, rot: rest.rot + turn, zoom: 1 }); }
      else Object.assign(state, wide(1.05));
      render();
    }

    blades.forEach((blade, index) => {
      const image = new window.Image();
      image.decoding = 'async';
      image.src = '/media/treated/' + bladeSet[index].src + '.webp';
      image.decode().then(() => {
        if (!alive) return;
        blade.image = image;
        places = placeBlades(rest, blades, width, height);
        draw();
      }, () => {});
    });

    const framed = (index: number): Iris => {
      const [dx, dy, size, turn] = shots[index].frame;
      return { x: rest.x + dx * rest.r, y: rest.y + dy * rest.r, r: rest.r * size, rot: rest.rot + turn };
    };
    const timeline = gsap.timeline({ onUpdate: draw });
    function settle(quick = false) {
      settled = true;
      gsap.killTweensOf(state);
      setReady(true);
      setPlaying(!calm);
      timeline.clear().time(0);
      if (calm) { Object.assign(state, rest, { zoom: 1 }); render(); return; }
      timeline.to(state, { ...rest, zoom: 1, duration: quick ? 1.1 : 1.5, ease: 'expo.inOut' }).play();
    }

    shutter.current = (next) => {
      if (next === current.current) return;
      const swap = () => { current.current = next; setActive(next); };
      if (calm) { swap(); return; }
      timeline.clear().time(0);
      timeline.to(state, { r: 0, rot: rest.rot + .42, duration: .5, ease: 'power3.in' })
        .add(swap)
        .set(state, { zoom: 1.16 }, '+=.09')
        .to(state, { ...framed(next), duration: .95, ease: 'expo.out' })
        .to(state, { zoom: 1, duration: 1.3, ease: 'power3.out' }, '<').play();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    const onSettle = () => settle();
    const onPush = () => { if (!settled) gsap.to(state, { ...wide(cover()), duration: .75, ease: 'power2.in', onUpdate: draw }); };
    window.addEventListener('toco:settle', onSettle);
    window.addEventListener('toco:push', onPush);
    if (!waiting) {
      if (!calm) Object.assign(state, wide(cover()));
      render();
      requestAnimationFrame(() => settle(true));
    }

    const fine = matchMedia('(pointer: fine)').matches && !calm;
    const moveX = gsap.quickTo(state, 'px', { duration: .9, ease: 'power3.out', onUpdate: draw });
    const moveY = gsap.quickTo(state, 'py', { duration: .9, ease: 'power3.out' });
    const point = (event: PointerEvent) => { moveX((event.clientX / innerWidth - .5) * 2); moveY((event.clientY / innerHeight - .5) * 2); };
    if (fine) element.addEventListener('pointermove', point);

    return () => {
      alive = false;
      cancelAnimationFrame(queued);
      observer.disconnect();
      timeline.kill();
      gsap.killTweensOf(state);
      window.removeEventListener('toco:settle', onSettle);
      window.removeEventListener('toco:push', onPush);
      element.removeEventListener('pointermove', point);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: .35 });
    observer.observe(section.current!);
    const timer = window.setInterval(() => {
      if (visible && !document.hidden) shutter.current?.((current.current + 1) % shots.length);
    }, 5200);
    return () => { observer.disconnect(); window.clearInterval(timer); };
  }, [playing, active]);

  const { event } = shots[active];
  return <section ref={section} className={'hero' + (ready ? ' is-ready' : '')} aria-labelledby="home-title" data-blades={BLADES}>
    <span className="hero-probe" aria-hidden="true" />
    <div ref={photos} className="hero-photos">
      {shots.map(({ still, zoom }, index) => (index === 0 || ready) && <Image key={still.src} src={still.src} alt={index === active ? still.alt : ''}
        aria-hidden={index !== active} width={still.width} height={still.height} preload={index === 0} loading={index ? 'eager' : undefined}
        sizes="(max-width: 899px) 130vw, 62vw" data-active={index === active}
        style={{ '--fx': still.focus[0], '--fy': still.focus[1], '--z': zoom, '--ar': still.height / still.width } as CSSProperties} />)}
    </div>
    <canvas ref={canvas} className="hero-iris" aria-hidden="true" />
    <span className="hero-shade" aria-hidden="true" />
    <div className="hero-copy wrap">
      <Board name="hero" as="h1" id="home-title" focusable />
      <p className="hero-lead"><strong>Toco Strong Media 868</strong> covers Carnival, J’ouvert, fetes and live events across Trinidad &amp; Tobago, in photographs and video.</p>
      <div className="row"><ButtonLink href="/work">See the coverage</ButtonLink><ButtonLink tone="line" href="/inquire">Book coverage</ButtonLink>
        <a href="#services" className="text-link">What we do</a></div>
    </div>
    <div className="hero-now">
      <Link href={event.href}><span className="face">{event.title}</span><small>{[event.category, event.place].filter(Boolean).join(', ')}</small></Link>
      <div>
        <button type="button" onClick={() => shutter.current?.((current.current + 1) % shots.length)}>Next frame</button>
        <button type="button" aria-pressed={!playing} onClick={() => setPlaying(!playing)}>Hold</button>
      </div>
    </div>
  </section>;
}
