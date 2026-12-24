'use client';

import gsap from 'gsap';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { events, mediaSummary } from '@/content/events';
import type { Still } from '@/content/media';
import { Picture } from '../picture';
import { ButtonLink } from '../ui';

/** Finds the face inside a cropped photograph, using the same crop that Picture applies. */
function faceIn({ width, height, focus: [fx, fy] }: Still, boxW: number, boxH: number): [number, number] {
  const scale = Math.max(boxW / width, boxH / height), w = width * scale, h = height * scale;
  return [(boxW - w) * fx + fx * w, (boxH - h) * Math.max(0, (fy - .12) * 1.3) + fy * h];
}

/**
 * A wall of events seen through a camera. Moving pans the wall, focus locks onto the nearest face,
 * and choosing a frame fires the shutter and opens the event. On phones the wall swipes under a fixed frame.
 */
export function Viewfinder() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(1);
  const event = events[active];

  useEffect(() => {
    const element = root.current!;
    const media = gsap.matchMedia();
    media.add({ phone: '(max-width: 899px)', desk: '(min-width: 900px)', calm: '(prefers-reduced-motion: reduce)' }, (context) => {
      const { phone, calm } = context.conditions as { phone: boolean; calm: boolean };
      const walls = gsap.utils.toArray<HTMLElement>('.finder-wall', element);
      const items = gsap.utils.toArray<HTMLElement>('a', walls[0]);

      if (phone) {
        const pick = () => {
          const middle = walls[0].scrollLeft + walls[0].clientWidth / 2;
          let best = 0;
          items.forEach((item, index) => {
            const distance = (entry: HTMLElement) => Math.abs(entry.offsetLeft + entry.offsetWidth / 2 - middle);
            if (distance(item) < distance(items[best])) best = index;
          });
          setActive(best);
        };
        walls[0].addEventListener('scroll', pick, { passive: true });
        pick();
        return () => walls[0].removeEventListener('scroll', pick);
      }

      const focus = element.querySelector<HTMLElement>('.finder-focus')!;
      const frame = element.querySelector<HTMLElement>('.finder-frame')!;
      const spot = element.querySelector<HTMLElement>('.finder-spot')!;
      const eye = { p: 1.5 / events.length, y: .45, x: 0, top: 0, fx: 0, fy: 0 };
      let chosen = -1;

      function aim() {
        const width = element.clientWidth, height = walls[0].clientHeight, each = items[0].offsetWidth, all = each * items.length;
        const pan = -eye.p * (all - width);
        const over = Math.min(items.length - 1, Math.max(0, Math.floor(eye.p * items.length)));
        const [faceX, faceY] = faceIn(events[over].lead, each, height);
        const frameW = Math.min(each * .84, 460), frameH = Math.min(height * .64, frameW * 1.28);
        // The frame leans towards the face it has found and still follows the hand a little.
        const face = [over * each + faceX + pan, faceY];
        const hand = [eye.p * width, eye.y * height];
        const x = Math.min(width - frameW / 2 - 12, Math.max(frameW / 2 + 12, face[0] * .78 + hand[0] * .22));
        const y = Math.min(height - frameH / 2 - 12, Math.max(frameH / 2 + 14, face[1] * .8 + hand[1] * .2 + frameH * .12));
        if (chosen !== over) { chosen = over; setActive(over); }
        return { pan, x, y, frameW, frameH, face };
      }
      const now = { pan: 0, x: 0, y: 0, frameW: 0, frameH: 0, faceX: 0, faceY: 0 };
      function paint() {
        walls[0].style.transform = `translate3d(${now.pan}px, 0, 0)`;
        const zoom = 1.07;
        walls[1].style.transform = `translate3d(${now.x + (now.pan - now.x) * zoom}px, ${now.y - now.y * zoom}px, 0) scale(${zoom})`;
        const left = now.x - now.frameW / 2, top = now.y - now.frameH / 2;
        focus.style.clipPath = `inset(${top}px calc(100% - ${left + now.frameW}px) calc(100% - ${top + now.frameH}px) ${left}px)`;
        frame.style.transform = `translate3d(${left}px, ${top}px, 0)`;
        frame.style.width = now.frameW + 'px'; frame.style.height = now.frameH + 'px';
        spot.style.transform = `translate3d(${now.x + (now.faceX - now.x) * zoom - left}px, ${now.y + (now.faceY - now.y) * zoom - top}px, 0)`;
      }
      const move = gsap.quickTo;
      const keys = ['pan', 'x', 'y', 'frameW', 'frameH', 'faceX', 'faceY'] as const;
      const drive = Object.fromEntries(keys.map((key) => [key, move(now, key, { duration: calm ? .01 : .75, ease: 'power3.out', onUpdate: paint })])) as unknown as Record<(typeof keys)[number], (value: number) => void>;
      function follow() {
        const { pan, x, y, frameW, frameH, face } = aim();
        const next = { pan, x, y, frameW, frameH, faceX: face[0], faceY: face[1] };
        keys.forEach((key) => drive[key](next[key]));
      }
      function jump() {
        const { pan, x, y, frameW, frameH, face } = aim();
        Object.assign(now, { pan, x, y, frameW, frameH, faceX: face[0], faceY: face[1] });
        paint();
      }
      const point = (pointer: PointerEvent) => {
        const box = element.getBoundingClientRect();
        eye.p = Math.min(.999, Math.max(0, (pointer.clientX - box.left) / box.width));
        eye.y = Math.min(1, Math.max(0, (pointer.clientY - box.top) / box.height));
        follow();
      };
      const tabbed = (change: FocusEvent) => {
        const index = items.indexOf(change.target as HTMLElement);
        if (index >= 0 && (change.target as HTMLElement).matches(':focus-visible')) { eye.p = (index + .5) / items.length; follow(); }
      };
      jump();
      const size = new ResizeObserver(jump);
      size.observe(element);
      element.addEventListener('pointermove', point);
      element.addEventListener('focusin', tabbed);
      return () => {
        size.disconnect();
        gsap.killTweensOf(now);
        element.removeEventListener('pointermove', point);
        element.removeEventListener('focusin', tabbed);
        [...walls, focus, frame, spot].forEach((part) => part.removeAttribute('style'));
      };
    });
    return () => media.revert();
  }, []);

  const wall = (sharp: boolean) => <div className="finder-wall">{events.map(({ slug, title, lead, href }, index) => {
    const photo = <span data-frame={sharp ? undefined : slug}><Picture still={lead} sizes="(max-width: 899px) 78vw, 40vw" decorative /></span>;
    return sharp ? <span key={slug} className="finder-item">{photo}</span> :
      <Link key={slug} href={href} className={'finder-item' + (index === active ? ' is-active' : '')} aria-label={'Open ' + title} draggable={false}>{photo}</Link>;
  })}</div>;

  return <section ref={root} className="finder" aria-labelledby="finder-title" data-shutter>
    {wall(false)}
    <div className="finder-focus" aria-hidden="true">{wall(true)}</div>
    <div className="finder-frame" aria-hidden="true"><i /><i /><i /><i /><span className="finder-spot"><b key={active} /></span></div>
    <header className="wrap finder-head"><h2 id="finder-title" className="face">Find your event</h2>
      <p><span className="for-mouse">Move across the wall. Focus follows the faces.</span><span className="for-touch">Swipe the wall. Tap a frame to open it.</span></p></header>
    <div className="wrap finder-now">
      <div><h3 className="face">{event.title}</h3><p>{event.summary}</p><p>{[event.location, mediaSummary(event)].filter(Boolean).join('. ')}.</p></div>
      <ButtonLink href={event.href}>Open this event</ButtonLink>
    </div>
  </section>;
}
