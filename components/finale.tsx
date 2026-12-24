'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { albumOf, facebook, instagram, reelOf, summit, type Still } from '@/content/media';
import { Board } from './board';
import { drawIris, type Blade, type Iris } from './home/iris';
import { ButtonLink, External } from './ui';

const plates: Blade[] = Array.from({ length: 8 }, () => ({ image: null, focus: [.5, .5], fill: '#000' }));
const pages = [['/work', 'Coverage'], ['/videos', 'Reels'], ['/services', 'Services'], ['/about', 'About']];

// A different face closes each part of the site.
const endings: [string, Still, number][] = [
  ['/albums/wicked-jab', albumOf('carnival-sunday')!.photos[1], 1.4], ['/work', albumOf('wicked-jab')!.photos[0], 1.5], ['/albums', albumOf('wicked-jab')!.photos[0], 1.5],
  ['/videos', reelOf('carnival-sunday')!.poster, 1.3], ['/services', reelOf('trini-soca-cruise')!.poster, 1.5], ['/about', albumOf('beach-to-beach')!.photos[2], 1.6],
];

/** The last scene of every page. The picture fills the frame, then the iris closes around the crowd as the page ends. */
export function Finale() {
  const pathname = usePathname();
  const booking = pathname === '/inquire';
  const [, still, zoom] = endings.find(([path]) => pathname.startsWith(path)) ?? ['', reelOf('pavement-lime')!.poster, 1.36] as const;
  const scene = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (booking) return;
    const element = scene.current!, surface = canvas.current!;
    const context = surface.getContext('2d')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0, height = 0, queued = 0, shown = -1;
    let rest: Iris = { x: 0, y: 0, r: 0, rot: 0 };

    function render() {
      queued = 0;
      const top = element.getBoundingClientRect().top;
      const raw = calm ? 1 : Math.min(1, Math.max(0, 1 - top / (Math.min(innerHeight, height) * .92)));
      if (Math.abs(raw - shown) < .0005) return;
      shown = raw;
      const closed = raw < .5 ? 4 * raw ** 3 : 1 - (-2 * raw + 2) ** 3 / 2;
      const wide = Math.hypot(width, height) * .75;
      const [fx, fy] = still.focus, across = rest.r * 2 * zoom, down = across * still.height / still.width;
      const cover = 1.04 * Math.max(rest.x / (across * fx), (width - rest.x) / (across * (1 - fx)), rest.y / (down * fy + rest.r * .16), (height - rest.y) / (down * (1 - fy) - rest.r * .16));
      photo.current!.style.transform = `scale(${cover + (1 - cover) * closed})`;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawIris(context, { x: width / 2 + (rest.x - width / 2) * closed, y: height / 2 + (rest.y - height / 2) * closed,
        r: wide + (rest.r - wide) * closed, rot: rest.rot - (1 - closed) * .8 }, rest, plates, [], width, height, [0, 0], { stroke: '#6d6d78', line: 1.5, flat: true });
    }
    const draw = () => { if (!queued) queued = requestAnimationFrame(render); };
    function measure() {
      const probe = getComputedStyle(element.querySelector('.finale-probe')!);
      width = element.clientWidth; height = element.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      surface.width = Math.round(width * ratio); surface.height = Math.round(height * ratio);
      rest = { x: parseFloat(probe.left), y: parseFloat(probe.top), r: parseFloat(probe.width) / 2, rot: -.2 };
      photo.current!.style.transformOrigin = rest.x + 'px ' + rest.y + 'px';
      shown = -1;
      render();
    }
    measure();
    const size = new ResizeObserver(measure);
    size.observe(element);
    // Only listen to scrolling while the scene is near the window.
    const near = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { window.addEventListener('scroll', draw, { passive: true }); draw(); }
      else window.removeEventListener('scroll', draw);
    }, { rootMargin: '20%' });
    near.observe(element);
    return () => { cancelAnimationFrame(queued); size.disconnect(); near.disconnect(); window.removeEventListener('scroll', draw); };
  }, [booking, still, zoom]);

  return <footer className={'finale' + (booking ? ' is-short' : '')}>
    {!booking && <div ref={scene} className="finale-scene">
      <span className="finale-probe" aria-hidden="true" />
      <div ref={photo} className="finale-photo" aria-hidden="true"><Image src={still.src} width={still.width} height={still.height} alt="" sizes="(max-width: 899px) 130vw, 80vw"
        style={{ '--fx': still.focus[0], '--fy': still.focus[1], '--z': zoom, '--ar': still.height / still.width } as CSSProperties} /></div>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="finale-copy wrap"><Board name="finale" /><ButtonLink href="/inquire">Book coverage</ButtonLink></div>
    </div>}
    <div className="finale-base wrap">
      <Link href="/" className="finale-badge" aria-label="Toco Strong Media 868, home"><Image src="/media/branding/badge.webp" width={64} height={64} alt="" /></Link>
      <nav aria-label="Footer">{pages.map(([href, text]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{text}</Link>)}</nav>
      <div className="finale-social"><External href={instagram}>Instagram</External><External href={facebook}>Facebook</External></div>
      <p>Unofficial demonstration. <a href={summit}>Website concept by Summit Marketing Group</a></p>
    </div>
  </footer>;
}
