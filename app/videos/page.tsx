import type { Metadata } from 'next';
import { reels } from '@/content/media';
import { Archive } from '@/components/archive';
import { ContactFinale, PageIntro } from '@/components/presentation';

export const metadata: Metadata = { title: 'Videos', description: 'Browse Carnival, live event and cruise reels shared on Instagram.' };

export default function Videos() {
  return <>
    <PageIntro label="Videography" title="Videos" description="Carnival, live events and cruise reels from the Instagram feed. Open a reel to watch it on Instagram." />
    <Archive reels={reels} />
    <ContactFinale />
  </>;
}
