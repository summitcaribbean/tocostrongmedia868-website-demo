import type { Metadata } from 'next';
import { albums } from '@/content/media';
import { Archive } from '@/components/archive';
import { ContactFinale } from '@/components/presentation';

export const metadata: Metadata = { title: 'Albums', description: 'Explore Carnival and J’ouvert photo albums from Trinidad and Tobago.' };

export default function Albums() {
  return <div className="albums-page">
    <header className="page-intro shell"><p className="eyebrow">Photo albums / Trinidad & Tobago</p>
      <h1>Were you <em>there?</em></h1><p className="intro-text">Find your event, open the contact sheet and get closer to the photographs.</p></header>
    <Archive albums={albums} />
    <ContactFinale />
  </div>;
}
