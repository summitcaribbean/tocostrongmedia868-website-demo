import type { Metadata } from 'next';
import { albums, reels } from '@/content/media';
import { Archive } from '@/components/archive';
import { ContactFinale } from '@/components/presentation';

export const metadata: Metadata = { title: 'Archive', description: 'Search and filter photo albums and reels by event, category or year.' };

export default function Work() {
  return <div className="work-page">
    <header className="page-intro shell"><p className="eyebrow">Albums and reels</p><h1>The <em>archive.</em></h1>
      <p className="intro-text">Look up an event by name, or browse the feed by coverage, format and year.</p></header>
    <Archive albums={albums} reels={reels} />
    <ContactFinale />
  </div>;
}
