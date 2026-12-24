import type { Metadata } from 'next';
import { reels } from '@/content/media';
import { frames } from '@/content/editorial';
import { Archive } from '@/components/archive';
import { ContactFinale } from '@/components/presentation';
import { PhotoMontage, ScreeningRoom } from '@/components/screening-room';

export const metadata: Metadata = { title: 'Videos', description: 'Browse Carnival, live event and cruise reels shared on Instagram.' };

export default function Videos() {
  return <div className="videos-page">
    <header className="page-intro shell"><p className="eyebrow">Video archive</p><h1>Videos<em>.</em></h1>
      <p className="intro-text">Carnival, live events and cruise reels from the feed.</p></header>
    <ScreeningRoom reels={reels} />
    <div className="montage-bar"><div className="shell"><span>Photographs from Carnival and J’ouvert</span>
      <PhotoMontage frames={frames.map(({ still }) => still)} /></div></div>
    <div className="video-catalog"><div className="shell"><h2>Find a <em>reel.</em></h2></div><Archive reels={reels} /></div>
    <ContactFinale />
  </div>;
}
