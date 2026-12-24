import Link from 'next/link';
import { ArrowLeft, Play } from 'lucide-react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { reels } from '@/content/media';
import { ContactFinale, ExternalSource, PageIntro, ReelCard, StillImage } from '@/components/presentation';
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
  return <>
    <div className="site-shell detail-back"><Link href="/videos" className="text-link"><ArrowLeft size={17} /> All videos</Link></div>
    <PageIntro title={reel.title} label={reel.category} description={reel.description} />
    <section className="site-shell section-bottom video-detail" aria-labelledby="reel-watch">
      <div className="video-detail-image">
        {reel.file ? <FilmPlayer film={reel.file} title={reel.title} /> :
          <StillImage still={reel.poster} sizes="(max-width: 650px) 75vw, 33vw" fit="contain" />}
      </div>
      <div className="video-detail-copy"><h2 id="reel-watch">Watch the reel</h2>
        <p>Shared on Instagram by {reel.poster.publisher}.</p>
        <ExternalSource href={reel.poster.source} button><Play size={17} aria-hidden="true" /> Watch on Instagram</ExternalSource>
      </div>
    </section>
    <section className="site-shell section-bottom" aria-labelledby="related-reels">
      <h2 className="related-heading" id="related-reels">More videos</h2>
      <div className="reel-grid">{related.map((entry) => <ReelCard key={entry.slug} reel={entry} />)}</div>
    </section>
    <ContactFinale />
  </>;
}
