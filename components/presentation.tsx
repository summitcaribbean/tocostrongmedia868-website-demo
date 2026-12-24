import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle, Play } from 'lucide-react';
import { instagram, type Album, type Reel, type Still } from '@/content/media';

export function StillImage({ still, sizes, preload = false, fit = 'cover', decorative = false }: {
  still: Still; sizes: string; preload?: boolean; fit?: 'cover' | 'contain'; decorative?: boolean;
}) {
  return <Image src={still.src} alt={decorative ? '' : still.alt} fill sizes={sizes} preload={preload}
    style={{ objectFit: fit, objectPosition: fit === 'contain' ? 'center' : still.position }} />;
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="kicker"><span aria-hidden="true" />{children}</p>;
}

export function PageIntro({ label, title, description }: { label: string; title: string; description: string }) {
  return <header className="page-intro site-shell"><Kicker>{label}</Kicker><h1>{title}<em>.</em></h1><p className="intro-text">{description}</p></header>;
}

export function ExternalSource({ href, children, button = false }: { href: string; children: React.ReactNode; button?: boolean }) {
  return <a className={button ? 'button button-accent' : 'text-link'} href={href} target="_blank" rel="noreferrer">
    {children}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens a new tab)</span></a>;
}

export function AlbumCard({ album }: { album: Album }) {
  return <article className="album-card"><Link href={'/albums/' + album.slug}>
    <div className="album-image" data-project-image><StillImage still={album.photos[0]} sizes="(max-width: 650px) 92vw, 53vw" />
      <span className="media-action"><ArrowUpRight size={24} aria-hidden="true" /></span></div>
    <div className="card-line"><div><p className="eyebrow">{[album.category, album.location].filter(Boolean).join(' / ')}</p>
      <h3>{album.title}</h3></div><span className="card-count">{album.photos.length} photos</span></div>
  </Link></article>;
}

export function ReelCard({ reel }: { reel: Reel }) {
  return <article className="reel-card"><Link href={'/videos/' + reel.slug}>
    <div className="reel-image" data-project-image><StillImage still={reel.poster} sizes="(max-width: 650px) 45vw, 29vw" />
      <span className="media-action"><Play size={20} aria-hidden="true" /></span></div>
    <div className="card-line"><div><p className="eyebrow">{reel.category}</p><h3>{reel.title}</h3></div>
      <ArrowUpRight className="card-arrow" size={19} aria-hidden="true" /></div>
  </Link></article>;
}

export function ContactFinale() {
  return <section className="contact-finale" data-finale><div className="site-shell finale-inner">
    <Kicker>Start a project</Kicker>
    <h2>Your next moment<br /> deserves to be <em>remembered.</em></h2>
    <div className="action-row">
      <Link href="/inquire" className="button button-cream">Let’s create <ArrowUpRight size={17} /></Link>
      <a href={instagram} className="button button-ghost"><MessageCircle size={17} /> Find us on Instagram</a>
    </div>
  </div></section>;
}
