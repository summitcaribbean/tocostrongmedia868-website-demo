import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle, Play } from 'lucide-react';
import { instagram, type Album, type Reel, type Still } from '@/content/media';
import { AlbumLink } from './album-link';

export function StillImage({ still, sizes, preload = false, fit = 'cover', decorative = false, loading }: {
  still: Still; sizes: string; preload?: boolean; fit?: 'cover' | 'contain'; decorative?: boolean; loading?: 'eager' | 'lazy';
}) {
  return <Image src={still.src} alt={decorative ? '' : still.alt} fill sizes={sizes} preload={preload} loading={loading}
    style={{ objectFit: fit, objectPosition: fit === 'contain' ? 'center' : still.position }} />;
}

export function PageIntro({ label, title, description }: { label: string; title: string; description: string }) {
  return <header className="page-intro shell"><p className="eyebrow">{label}</p><h1>{title}<em>.</em></h1><p className="intro-text">{description}</p></header>;
}

export function ExternalSource({ href, children, button = false }: { href: string; children: React.ReactNode; button?: boolean }) {
  return <a className={button ? 'button button-accent' : 'text-link'} href={href} target="_blank" rel="noreferrer">
    {children}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens a new tab)</span></a>;
}

export function AlbumCard({ album }: { album: Album }) {
  return <article className="album-card"><AlbumLink slug={album.slug}>
    <div className="album-image" data-print={album.slug}><StillImage still={album.photos[0]} sizes="(max-width: 650px) 81vw, 45vw" />
      <span className="media-action"><ArrowUpRight size={23} aria-hidden="true" /></span></div>
    <div className="card-line"><div><p className="eyebrow">{[album.category, album.location, album.year].filter(Boolean).join(' / ')}</p>
      <h3>{album.title}</h3></div><span className="card-count">{album.photos.length} photos</span></div>
  </AlbumLink></article>;
}

export function ReelCard({ reel }: { reel: Reel }) {
  return <article className="reel-card"><Link href={'/videos/' + reel.slug}>
    <div className="reel-image"><StillImage still={reel.poster} sizes="(max-width: 650px) 35vw, 20vw" />
      <span className="media-action"><Play size={17} aria-hidden="true" /></span></div>
    <div className="card-line"><div><p className="eyebrow">{reel.category}{reel.year ? ' / ' + reel.year : ''}</p><h3>{reel.title}</h3></div>
      <ArrowUpRight className="card-arrow" size={19} aria-hidden="true" /></div>
  </Link></article>;
}

export function ContactFinale({ service }: { service?: 'photography' | 'videography' }) {
  return <section className="contact-finale"><div className="shell finale-inner">
    <div><p className="eyebrow">Photography & videography / Trinidad & Tobago</p><h2>Put us in <em>the picture.</em></h2></div>
    <div className="action-row">
      <Link href={service ? '/inquire?service=' + service : '/inquire'} className="button button-cream">Book media coverage <ArrowUpRight size={17} /></Link>
      <a href={instagram} className="text-link"><MessageCircle size={17} /> Find us on Instagram</a>
    </div>
  </div></section>;
}
