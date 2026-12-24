import type { Metadata } from 'next';
import { Inquiry } from '@/components/inquiry';
import { ExternalSource, PageIntro } from '@/components/presentation';
import { instagram } from '@/content/media';

export const metadata: Metadata = { title: 'Book a Shoot', description: 'Prepare a photography or videography enquiry for Toco Strong Media 868.' };

export default async function Inquire({ searchParams }: { searchParams: Promise<{ service?: string; project?: string }> }) {
  const { service, project } = await searchParams;
  const initialService = service === 'photography' || service === 'videography' || service === 'both' ? service : '';
  return <>
    <PageIntro label="Trinidad & Tobago" title="Book a shoot" description="Planning a fete, Carnival coverage or a project for your brand? Put the details together before getting in touch." />
    <div className="site-shell section-bottom inquiry-layout">
      <Inquiry initialService={initialService} partnership={project === 'collaboration'} />
      <aside className="inquiry-aside"><h2>Message on Instagram</h2>
        <p>If you already have a brief, you can contact Toco Strong Media directly through the profile.</p>
        <ExternalSource href={instagram}>@tocostrongmedia868</ExternalSource>
      </aside>
    </div>
  </>;
}
