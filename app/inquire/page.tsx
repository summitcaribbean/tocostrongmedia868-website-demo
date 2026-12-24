import type { Metadata } from 'next';
import { Inquiry } from '@/components/inquiry';
import { Picture } from '@/components/picture';
import { External } from '@/components/ui';
import { instagram, reelOf } from '@/content/media';
import type { ServiceId } from '@/content/services';

export const metadata: Metadata = { title: 'Book coverage', description: 'Prepare a photography or videography enquiry for Toco Strong Media 868.' };

export default async function Inquire({ searchParams }: { searchParams: Promise<{ service?: string; project?: string }> }) {
  const { service, project } = await searchParams;
  const chosen = (['photography', 'videography', 'both'] as const).find((id) => id === service) ?? '' as ServiceId | '';
  return <div className="inquire">
    <aside><Picture still={reelOf('trini-soca-cruise')!.poster} sizes="(max-width: 899px) 1px, 34vw" decorative /></aside>
    <div className="inquire-body"><header><h1 className="face">Book coverage</h1>
      <p>Three short steps and you’ll have a clear enquiry to send. Rather just talk? <External href={instagram}>Message on Instagram</External></p></header>
      <Inquiry service={chosen} collaboration={project === 'collaboration'} /></div>
  </div>;
}
