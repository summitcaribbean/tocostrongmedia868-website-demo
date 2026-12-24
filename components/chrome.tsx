'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { facebook, instagram, summit } from '@/content/media';

const links = [
  { href: '/albums', text: 'Albums' }, { href: '/videos', text: 'Videos' },
  { href: '/services', text: 'Services' }, { href: '/about', text: 'About' },
];

function Wordmark() {
  return <Link className="wordmark" href="/">
    <span className="wordmark-icon" aria-hidden="true"><i /><i /><i /></span>
    <span>TOCO STRONG{' '}<span className="wordmark-small">MEDIA 868<span>.</span></span></span>
    <span className="sr-only"> Home</span>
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
    <div className="site-shell nav-shell">
      <Wordmark />
      <nav className="desktop-nav" aria-label="Main navigation">{items}</nav>
      <nav className="mobile-tabs" aria-label="Mobile portfolio">{items.slice(0, 2)}</nav>
      <Link className="button button-small nav-book" href="/inquire">Book a shoot <ArrowUpRight size={16} /></Link>
      <button ref={toggle} className="icon-button menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpenPath(open ? null : pathname)}>
        {open ? <X size={23} /> : <Menu size={23} />}
      </button>
    </div>
    <div id="mobile-nav"><AnimatePresence initial={false}>
      {open && <motion.nav className="mobile-menu" aria-label="Mobile navigation"
        initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : -12 }} animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }}>
        {items.slice(2)}<Link href="/inquire" onClick={close}>Book a shoot <ArrowUpRight size={19} /></Link>
      </motion.nav>}
    </AnimatePresence></div>
  </header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="site-shell">
    <div className="footer-main">
      <Wordmark />
      <nav className="footer-nav" aria-label="Footer navigation">
        {links.map(({ href, text }) => <Link key={href} href={href}>{text}</Link>)}
        <Link href="/work">Archive</Link>
      </nav>
      <div className="footer-social">
        <a href={instagram}>Instagram <ArrowUpRight size={16} /></a>
        <a href={facebook}>Facebook <ArrowUpRight size={15} /></a>
      </div>
    </div>
    <div className="footer-bottom"><span>Unofficial website concept</span>
      <a href={summit}>Website Concept by Summit Marketing Group <ArrowUpRight size={14} /></a>
    </div>
  </div></footer>;
}
