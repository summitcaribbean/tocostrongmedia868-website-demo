import type { Metadata } from 'next';
import { albums, reels } from '@/content/media';
import { Archive } from '@/components/archive';
import { ContactFinale, PageIntro } from '@/components/presentation';

export const metadata: Metadata = { title: 'Archive', description: 'Browse and filter the Toco Strong Media 868 website concept collection.' };

export default function Work() {
  return <>
    <PageIntro label="Photography & videography" title="The archive" description="Browse photo albums and reels from across the feed. Filter by format or event category." />
    <Archive albums={albums} reels={reels} />
    <ContactFinale />
  </>;
}
