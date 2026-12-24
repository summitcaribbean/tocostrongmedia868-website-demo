import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { albums, reels } from '@/content/media';
import { ContactFinale, PageIntro, StillImage } from '@/components/presentation';

export const metadata: Metadata = { title: 'Services', description: 'Photography and videography across Trinidad and Tobago.' };

const services = [
  { title: 'Photography', slug: 'photography', sample: '/albums', sampleLabel: 'Explore albums', still: albums[1].photos[3],
    description: 'Keep the expressions, details and people that made it your day. Tell us the moments you want photographed and where they’ll happen.' },
  { title: 'Videography', slug: 'videography', sample: '/videos', sampleLabel: 'Explore videos', still: reels[0].poster,
    description: 'Capture how the moment moved and how the crowd responded. Tell us what you’re planning and how you want to share the film.' },
];

export default function Services() {
  return <>
    <PageIntro label="Across Trinidad & Tobago" title="Services" description="Photography and videography for the moments you’ll want to revisit." />
    <div className="site-shell section-bottom service-list">
      {services.map((service) => <section className="service-row" key={service.slug}>
        <div className="service-image"><StillImage still={service.still} sizes="(max-width: 780px) 90vw, 48vw" /></div>
        <div className="service-copy"><h2>{service.title}</h2><p>{service.description}</p>
          <div className="action-row">
            <Link className="button button-accent" href={'/inquire?service=' + service.slug}>Request a quote <ArrowUpRight size={16} /></Link>
            <Link className="text-link" href={service.sample}>{service.sampleLabel} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>)}
    </div>
    <ContactFinale />
  </>;
}
