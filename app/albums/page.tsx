import type { Metadata } from 'next';
import { albums } from '@/content/media';
import { Archive } from '@/components/archive';
import { ContactFinale, PageIntro } from '@/components/presentation';

export const metadata: Metadata = { title: 'Albums', description: 'Explore Carnival and J’ouvert photo albums from Trinidad and Tobago.' };

export default function Albums() {
  return <>
    <PageIntro label="Photography" title="Albums" description="From Carnival road to J’ouvert morning. Explore the photographs one album at a time." />
    <Archive albums={albums} />
    <ContactFinale />
  </>;
}
