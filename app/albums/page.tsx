import type { Metadata } from 'next';
import { CoveragePage } from '@/components/coverage-page';

export const metadata: Metadata = { title: 'Photo albums', description: 'Carnival and J’ouvert photo albums from Trinidad and Tobago.' };

export default function Albums() {
  return <CoveragePage format="photography" lead="The photo albums, by event. Open one to see every frame at full size." />;
}
