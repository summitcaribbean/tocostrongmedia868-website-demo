'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';

export function AlbumLink({ slug, className, children }: { slug: string; className?: string; children: ReactNode }) {
  const router = useRouter();
  const href = '/albums/' + slug;
  return <Link href={href} className={className} onNavigate={(event) => {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const source = document.querySelector<HTMLElement>('[data-print="' + slug + '"]');
    if (!source) return;
    event.preventDefault();
    source.style.viewTransitionName = 'album-print';
    const transition = document.startViewTransition(async () => {
      source.style.viewTransitionName = '';
      await new Promise<void>((resolve) => {
        const observer = new MutationObserver(check);
        const timer = window.setTimeout(finish, 700);
        function finish() { observer.disconnect(); window.clearTimeout(timer); resolve(); }
        function check() {
          const target = document.querySelector<HTMLElement>('[data-album-open="' + slug + '"]');
          if (!target) return;
          target.style.viewTransitionName = 'album-print';
          finish();
        }
        observer.observe(document.body, { childList: true, subtree: true });
        router.push(href);
        check();
      });
    });
    const clean = () => {
      const target = document.querySelector<HTMLElement>('[data-album-open="' + slug + '"]');
      if (target) target.style.viewTransitionName = '';
      source.style.viewTransitionName = '';
    };
    void transition.finished.then(clean, clean);
  }}>{children}</Link>;
}
