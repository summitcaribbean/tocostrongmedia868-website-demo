import Link from 'next/link';
import { ArrowLeft, Play } from 'lucide-react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { reels } from '@/content/media';
import { ContactFinale, ExternalSource, ReelCard, StillImage } from '@/components/presentation';
import { FilmPlayer } from '@/components/film';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return reels.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const reel = reels.find((entry) => entry.slug === slug);
  if (!reel) notFound();
  return { title: reel.title + ' Reel', description: reel.description };
}

export default async function ReelDetail({ params }: Props) {
  const { slug } = await params;
  const reel = reels.find((entry) => entry.slug === slug);
  if (!reel) notFound();
  const related = reels.filter((entry) => entry.slug !== slug).sort((a, b) =>
    Number(b.category === reel.category) - Number(a.category === reel.category)).slice(0, 3);
  return <div className="reel-detail-page">
    <section className="video-detail palette-plum">
      <div className="shell video-detail-shell">
        <div className="video-detail-copy">
          <Link href="/videos" className="text-link"><ArrowLeft size={17} /> All videos</Link>
          <p className="eyebrow">{reel.category}{reel.year ? ' / ' + reel.year : ''}</p>
          <h1>{reel.title}<em>.</em></h1><p>{reel.description}</p>
          <p>Published by {reel.poster.publisher}.</p>
          <ExternalSource href={reel.poster.source} button><Play size={17} aria-hidden="true" /> Watch on Instagram</ExternalSource>
        </div>
        <div className="video-detail-image">{reel.file ? <FilmPlayer film={reel.file} title={reel.title} /> :
          <StillImage still={reel.poster} sizes="(max-width: 650px) 78vw, 34vw" fit="contain" preload />}</div>
      </div>
    </section>
    <section className="shell video-catalog section-bottom" aria-labelledby="related-reels">
      <h2 className="related-heading" id="related-reels">More videos</h2>
      <div className="reel-index">{related.map((entry) => <ReelCard key={entry.slug} reel={entry} />)}</div>
    </section>
    <ContactFinale service="videography" />
  </div>;
}
