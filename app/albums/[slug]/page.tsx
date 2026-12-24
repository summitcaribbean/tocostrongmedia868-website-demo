import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { albums } from '@/content/media';
import { PhotoGallery } from '@/components/gallery';
import { AlbumCard, ContactFinale, PageIntro } from '@/components/presentation';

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
  return <>
    <div className="site-shell detail-back"><Link href="/albums" className="text-link"><ArrowLeft size={17} /> All albums</Link></div>
    <PageIntro title={album.title} label={[album.category, album.location].filter(Boolean).join(' / ')} description={album.description} />
    <section className="site-shell section-bottom" aria-labelledby="album-photos">
      <h2 className="sr-only" id="album-photos">Album photographs</h2>
      <p className="credit-line">{album.photos.length} photographs · Shared on Instagram by {album.photos[0].publisher}</p>
      <PhotoGallery photos={album.photos} />
    </section>
    <section className="site-shell section-bottom" aria-labelledby="related-albums">
      <h2 className="related-heading" id="related-albums">More albums</h2>
      <div className="album-grid">{albums.filter((entry) => entry.slug !== slug).slice(0, 2).map((entry) => <AlbumCard key={entry.slug} album={entry} />)}</div>
    </section>
    <ContactFinale />
  </>;
}
