'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { eventOf } from '@/content/events';
import { facebook, instagram } from '@/content/media';
import { Picture } from './picture';
import { ButtonLink, External } from './ui';

const links = [
  { href: '/work', text: 'Coverage', match: ['/work', '/albums'], still: eventOf('beach-to-beach').lead },
  { href: '/videos', text: 'Reels', match: ['/videos'], still: eventOf('pavement-lime').lead },
  { href: '/services', text: 'Services', match: ['/services'], still: eventOf('san-fernando-city-week').lead },
  { href: '/about', text: 'About', match: ['/about'], still: eventOf('wicked-jab').lead },
];

function Brand() {
  return <Link className="brand" href="/" aria-label="Toco Strong Media 868, home">
    <Image src="/media/branding/badge.webp" width={52} height={52} alt="" preload />
    <span>Toco Strong{' '}<b>Media 868</b></span>
  </Link>;
}

export function Header() {
  const pathname = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const [solid, setSolid] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const open = openAt === pathname;
  const current = (match: string[]) => match.some((path) => pathname === path || pathname.startsWith(path + '/')) ? 'page' as const : undefined;

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const outside = [document.getElementById('main'), document.querySelector('.finale')];
    outside.forEach((element) => element?.setAttribute('inert', ''));
    document.documentElement.classList.add('menu-open');
    // The panel can only take focus once it is visible, which takes longer on a slow phone. Ask until it does.
    const timer = window.setInterval(() => {
      const first = menu.current?.querySelector('a');
      first?.focus({ preventScroll: true });
      if (!first || document.activeElement === first) window.clearInterval(timer);
    }, 40);
    return () => {
      window.clearInterval(timer);
      outside.forEach((element) => element?.removeAttribute('inert'));
      document.documentElement.classList.remove('menu-open');
    };
  }, [open]);

  return <header className={'site-header' + (solid || open ? ' is-solid' : '')} onKeyDown={(event) => {
    if (event.key === 'Escape' && open) { setOpenAt(null); toggle.current?.focus(); }
  }}>
    <div className="wrap header-row">
      <Brand />
      <nav className="header-links" aria-label="Main">{links.map(({ href, text, match }) =>
        <Link key={href} href={href} aria-current={current(match)}>{text}</Link>)}</nav>
      <ButtonLink href="/inquire" className="header-book" aria-label="Book coverage">Book<em> coverage</em></ButtonLink>
      <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu"
        onClick={() => setOpenAt(open ? null : pathname)}><span aria-hidden="true"><i /><i /></span>{open ? 'Close' : 'Menu'}</button>
    </div>
    <div id="menu" ref={menu} className={'menu' + (open ? ' is-open' : '')} inert={!open}>
      <nav className="wrap" aria-label="Menu">
        {links.map(({ href, text, match, still }) => <Link key={href} href={href} aria-current={current(match)} onClick={() => setOpenAt(null)}>
          <span>{text}</span><i aria-hidden="true"><Picture still={still} sizes="40vw" decorative /></i></Link>)}
        <Link href="/inquire" className="menu-book" onClick={() => setOpenAt(null)}><span>Book</span></Link>
      </nav>
      <div className="wrap menu-foot"><External href={instagram}>Instagram</External><External href={facebook}>Facebook</External></div>
    </div>
  </header>;
}
