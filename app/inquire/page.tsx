import type { Metadata } from 'next';
import { Inquiry } from '@/components/inquiry';
import { ExternalSource, StillImage } from '@/components/presentation';
import { albums, instagram } from '@/content/media';

export const metadata: Metadata = { title: 'Book Media Coverage', description: 'Prepare a photography or videography enquiry for Toco Strong Media 868.' };

export default async function Inquire({ searchParams }: { searchParams: Promise<{ service?: string; project?: string }> }) {
  const { service, project } = await searchParams;
  const initialService = service === 'photography' || service === 'videography' || service === 'both' ? service : '';
  const still = albums[1].photos[2];
  return <div className="inquire-page">
    <div className="shell booking-shell">
      <aside className="booking-spread">
        <p className="eyebrow">Enquiries / Trinidad & Tobago</p><h1>Tell us<br /> <em>what’s on.</em></h1>
        <p>Planning a fete, a shoot or a brand activation? Put the event details together in one shareable brief.</p>
        <div className="booking-image"><StillImage still={still} sizes="(max-width: 750px) 92vw, 35vw" /></div>
        <div className="booking-credit"><ExternalSource href={still.source}>Photo source</ExternalSource>
          <ExternalSource href={instagram}>Message on Instagram</ExternalSource></div>
      </aside>
      <Inquiry initialService={initialService} partnership={project === 'collaboration'} />
    </div>
  </div>;
}
