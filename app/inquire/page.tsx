import type { Metadata } from 'next';
import { Inquiry } from '@/components/inquiry';
import type { ServiceId } from '@/content/services';

export const metadata: Metadata = { title: 'Book coverage', description: 'Prepare a photography or videography enquiry for Toco Strong Media 868.' };

export default async function Inquire({ searchParams }: { searchParams: Promise<{ service?: string; project?: string }> }) {
  const { service, project } = await searchParams;
  const chosen = (['photography', 'videography', 'both'] as const).find((id) => id === service) ?? '' as ServiceId | '';
  return <div className="inquire wrap">
    <header><h1 className="face">Book coverage</h1><p>Three short steps, then a written enquiry you can check, copy and send.</p></header>
    <Inquiry service={chosen} collaboration={project === 'collaboration'} />
  </div>;
}
