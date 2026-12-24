import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { albums, films, heroPhoto, reels } from '@/content/media';
import { AlbumCard, ContactFinale, ExternalSource, Kicker, StillImage } from '@/components/presentation';
import { CinematicMotion } from '@/components/cinematic-motion';
import { Viewfinder } from '@/components/gallery';
import { FilmPlayer } from '@/components/film';
import { EditingTimeline, type Moment } from '@/components/editing-timeline';
import { BehindLens, LensStory } from '@/components/story';

export default function Home() {
  const featuredReel = reels[0];
  const frames = [albums[1].photos[3], albums[0].photos[1], albums[2].photos[0]];
  const moments: readonly Moment[] = [
    { title: 'Carnival Sunday', context: 'Tobago / Photograph', detail: 'Beadwork and colour set the scene. The close portrait keeps the detail in view.', still: albums[0].photos[1] },
    { title: 'Beach to Beach', context: 'Tobago / Photograph', detail: 'An orange fan cuts across the crowd in this frame from the Monday wear parade.', still: albums[1].photos[3] },
    { title: 'Pavement Lime', context: 'Tobago / Reel cover', detail: 'A packed crowd at Next 99.1 FM’s Carnival lime. Open the source to watch the original reel.', still: featuredReel.poster, film: featuredReel.file },
    { title: 'City Week J’ouvert', context: 'San Fernando / Photograph', detail: 'A street portrait takes us from Tobago Carnival to City Week in San Fernando.', still: albums[3].photos[0] },
  ];
  return <CinematicMotion>
    <section className="hero" aria-labelledby="home-title">
      <div className="hero-media" data-focus-opening>
        <StillImage still={heroPhoto} sizes="(max-width: 650px) 100vw, 61vw" preload />
        {films.hero && <FilmPlayer film={films.hero} title="Toco Strong Media 868 hero montage" background />}
      </div>
      <div className="hero-shade" />
      <div className="hero-focus" data-focus-reticle aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="site-shell hero-inner">
        <div className="hero-copy">
          <div data-hero-copy><Kicker>Photography & videography / Trinidad & Tobago</Kicker></div>
          <h1 id="home-title"><span><span data-title-line>TOCO STRONG</span></span><span><span data-title-line>MEDIA 868<em>.</em></span></span></h1>
          <p className="hero-line" data-hero-copy>Capturing the moments that matter.</p>
          <div className="action-row" data-hero-copy>
            <Link href="/work" className="button button-accent">Explore our work <ArrowUpRight size={19} /></Link>
            <Link href="/inquire" className="button button-ghost">Book a shoot <ArrowRight size={17} /></Link>
          </div>
        </div>
        <div className="hero-bottom">
          <a href="#featured" className="scroll-cue"><ArrowDown size={18} /> Scroll to explore</a>
          <ExternalSource href={heroPhoto.source}>Carnival Sunday · Tobago / {heroPhoto.publisher}</ExternalSource>
        </div>
      </div>
    </section>
    <section id="featured" className="site-shell featured section-space" aria-labelledby="featured-title">
      <div className="section-heading">
        <div><Kicker>Featured reel</Kicker><h2 id="featured-title">Feel the <em>energy.</em></h2></div>
        <Link className="text-link" href="/videos">Explore videos <ArrowUpRight size={18} /></Link>
      </div>
      {films.showreel ? <div className="showreel-player" data-expand><FilmPlayer film={films.showreel} title="Toco Strong Media showreel" /></div>
        : <div className="reel-feature" data-expand>
          <div className="reel-feature-image"><StillImage still={featuredReel.poster} sizes="(max-width: 650px) 92vw, 69vw" /></div>
          <div className="reel-feature-copy">
            <p className="eyebrow">Tobago Carnival / Live events</p><h3>{featuredReel.title}</h3>
            <p>{featuredReel.description}</p>
            <ExternalSource href={featuredReel.poster.source} button><Play size={16} aria-hidden="true" /> Watch on Instagram</ExternalSource>
          </div>
        </div>}
    </section>
    <section className="selected-work section-space" aria-labelledby="albums-title"><div className="site-shell">
      <div className="section-heading">
        <div><Kicker>Photography</Kicker><h2 id="albums-title">Selected <em>albums.</em></h2></div>
        <Link className="text-link" href="/albums">Browse all albums <ArrowUpRight size={18} /></Link>
      </div>
      <div className="album-grid editorial"><AlbumCard album={albums[1]} /><AlbumCard album={albums[2]} /></div>
    </div></section>
    <LensStory />
    <section className="site-shell section-space" aria-labelledby="timeline-title">
      <div className="section-heading"><div><Kicker>Interactive edit</Kicker><h2 id="timeline-title">The cutting <em>room.</em></h2></div>
        <p className="timeline-instruction">Scrub the timeline or select a frame. Each moment links to its source.</p></div>
      <EditingTimeline moments={moments} />
    </section>
    <section className="site-shell viewfinder-section section-space" aria-labelledby="viewfinder-title">
      <div className="finder-intro">
        <Kicker>A closer look</Kicker><h2 id="viewfinder-title">The <em>viewfinder.</em></h2>
        <p>Move through three Carnival photographs. Zoom in to explore the details and drag to reframe the image.</p>
        <Link className="text-link" href="/albums">Open the photo albums <ArrowUpRight size={18} /></Link>
      </div>
      <Viewfinder photos={frames} />
    </section>
    <BehindLens />
    <ContactFinale />
  </CinematicMotion>;
}
