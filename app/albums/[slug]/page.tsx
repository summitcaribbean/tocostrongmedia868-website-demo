import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { albums } from '@/content/media';
import { PhotoGallery } from '@/components/gallery';
import { AlbumCard, ContactFinale, ExternalSource, StillImage } from '@/components/presentation';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return albums.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const album = albums.find((entry) => entry.slug === slug);
  if (!album) notFound();
  return { title: album.title, description: album.description };
}

export default async function AlbumDetail({ params }: Props) {
  const { slug } = await params;
  const album = albums.find((entry) => entry.slug === slug);
  if (!album) notFound();
  return <div className="album-detail">
    <header className={'album-front ' + (album.category === 'Carnival' ? 'palette-lagoon' : 'palette-clay')}>
      <div className="shell album-front-grid">
        <div className="album-front-copy">
          <Link href="/albums" className="text-link"><ArrowLeft size={17} /> All albums</Link>
          <p className="eyebrow">{[album.category, album.location, album.year].filter(Boolean).join(' / ')}</p>
          <h1>{album.title}<em>.</em></h1><p>{album.description}</p>
          <div className="action-row"><a className="button button-accent" href="#album-photos">See all {album.photos.length} photos <ArrowUpRight size={17} /></a></div>
          <ExternalSource href={album.photos[0].source}>Published by {album.photos[0].publisher}</ExternalSource>
        </div>
        <div className="album-front-image" data-album-open={slug}><StillImage still={album.photos[0]} sizes="(max-width: 750px) 92vw, 57vw" preload /></div>
      </div>
    </header>
    <section className="shell section-bottom album-exhibition" aria-labelledby="album-photos">
      <div className="spread-heading"><h2 id="album-photos">The <em>photographs.</em></h2><p>{album.photos.length} images · Select any photograph to enlarge it.</p></div>
      <PhotoGallery photos={album.photos} />
    </section>
    <section className="shell section-bottom" aria-labelledby="related-albums">
      <h2 className="related-heading" id="related-albums">More albums</h2>
      <div className="contact-sheet related-sheet">{albums.filter((entry) => entry.slug !== slug).slice(0, 2).map((entry) => <AlbumCard key={entry.slug} album={entry} />)}</div>
    </section>
    <ContactFinale service="photography" />
  </div>;
}
