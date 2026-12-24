import type { Metadata } from 'next';
import { CoveragePage } from '@/components/coverage-page';

export const metadata: Metadata = { title: 'Coverage', description: 'Find Carnival, J’ouvert, live event and cruise coverage from Trinidad and Tobago by event, place or year.' };

export default function Work() {
  return <CoveragePage lead="Every event in one place, with its photographs and its reel side by side. Search for the one you were at." />;
}
