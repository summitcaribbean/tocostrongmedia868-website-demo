'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * Opens each new page through an eight-sided iris. If the clicked link carries a data-frame,
 * that photograph travels into the matching data-frame on the next page instead.
 */
export function RouteIris() {
  const router = useRouter();
  const pathname = usePathname();
  const arrived = useRef<(() => void) | null>(null);

  useEffect(() => { arrived.current?.(); arrived.current = null; }, [pathname]);

  useEffect(() => {
    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.('a');
      if (!link || link.target || link.origin !== location.origin || link.pathname === location.pathname || link.hash) return;
      if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      event.preventDefault();
      const shutter = link.closest<HTMLElement>('[data-shutter]');
      if (shutter && link.querySelector('[data-frame]')) {
        // The viewfinder blinks once, like a shutter, before the picture opens.
        shutter.classList.add('is-firing');
        window.setTimeout(() => { open(link); shutter.classList.remove('is-firing'); }, 190);
        return;
      }
      open(link);
    }
    function open(link: HTMLAnchorElement) {
      const frame = link.querySelector<HTMLElement>('[data-frame]');
      const name = frame?.dataset.frame;
      if (frame) frame.style.viewTransitionName = 'event-frame';
      document.documentElement.dataset.transition = frame ? 'frame' : 'iris';
      let target: HTMLElement | null = null;
      const transition = document.startViewTransition(async () => {
        await new Promise<void>((resolve) => {
          const timer = window.setTimeout(resolve, 1500);
          arrived.current = () => { window.clearTimeout(timer); resolve(); };
          router.push(link.pathname + link.search);
        });
        if (frame) frame.style.viewTransitionName = '';
        target = name ? document.querySelector<HTMLElement>('main [data-frame-target="' + name + '"]') : null;
        if (target) target.style.viewTransitionName = 'event-frame';
      });
      const clean = () => {
        if (target) target.style.viewTransitionName = '';
        if (frame) frame.style.viewTransitionName = '';
        delete document.documentElement.dataset.transition;
      };
      transition.finished.then(clean, clean);
    }
    // Capture, so this runs before next/link handles the same click.
    document.addEventListener('click', navigate, true);
    return () => document.removeEventListener('click', navigate, true);
  }, [router]);

  return null;
}
