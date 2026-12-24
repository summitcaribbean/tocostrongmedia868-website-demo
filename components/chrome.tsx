'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Aperture, ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { facebook, instagram, summit } from '@/content/media';

const links = [
  { href: '/albums', text: 'Albums' }, { href: '/videos', text: 'Videos' },
  { href: '/work', text: 'Archive' }, { href: '/services', text: 'Services' }, { href: '/about', text: 'About' },
];

function Wordmark() {
  return <Link className="wordmark" href="/">
    <Aperture aria-hidden="true" strokeWidth={1.65} />
    <span>TOCO STRONG{' '}<small>MEDIA 868</small></span><span className="sr-only"> Home</span>
  </Link>;
}

export function Navigation() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpenPath(null);
  const items = links.map(({ href, text }) => <Link key={href} href={href} onClick={close}
    aria-current={pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined}>{text}</Link>);

  return <header className="site-header" onKeyDown={(event) => {
    if (event.key === 'Escape' && open) { close(); toggle.current?.focus(); }
  }}>
    <div className="shell nav-shell"><Wordmark />
      <nav className="desktop-nav" aria-label="Main navigation">{items}</nav>
      <nav className="mobile-tabs" aria-label="Mobile portfolio">{items.slice(0, 2)}</nav>
      <Link className="button nav-book" href="/inquire">Book coverage <ArrowUpRight size={16} /></Link>
      <button ref={toggle} className="icon-button menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpenPath(open ? null : pathname)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </div>
    <div id="mobile-nav"><AnimatePresence initial={false}>
      {open && <motion.nav className="mobile-menu" aria-label="Mobile navigation"
        initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }}
        exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: reduce ? 0 : .24 }}>
        {items.slice(2)}<Link href="/inquire" onClick={close}>Book media coverage <ArrowUpRight size={19} /></Link>
      </motion.nav>}
    </AnimatePresence></div>
  </header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-main"><Wordmark />
      <nav className="footer-nav" aria-label="Footer navigation">
        {links.map(({ href, text }) => <Link key={href} href={href}>{text}</Link>)}
      </nav>
      <div className="footer-social">
        <a href={instagram}>Instagram <ArrowUpRight size={15} /></a>
        <a href={facebook}>Facebook <ArrowUpRight size={15} /></a>
      </div>
    </div>
    <div className="footer-bottom"><span>Unofficial website concept</span>
      <a href={summit}>Website concept by Summit Marketing Group <ArrowUpRight size={14} /></a>
    </div>
  </div></footer>;
}
