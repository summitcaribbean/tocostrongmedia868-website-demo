import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ContactFinale } from '@/components/presentation';
import { ServiceDial } from '@/components/service-dial';

export const metadata: Metadata = { title: 'Services', description: 'Photography and videography across Trinidad and Tobago.' };

export default function Services() {
  return <div className="services-page">
    <header className="page-intro shell"><p className="eyebrow">Services / Trinidad & Tobago</p>
      <h1>On the <em>ground.</em></h1><p className="intro-text">Photography and videography for promoters, brands and people putting on an event.</p></header>
    <ServiceDial />
    <section className="shell service-brief"><header><h2>What’s in <em>the brief?</em></h2>
      <Link href="/inquire?project=collaboration" className="text-link">Enquire as a promoter or brand <ArrowUpRight size={16} /></Link></header>
      <div><h3>The event</h3><p>Start with the date, location, estimated hours and key moments on the run of show.</p></div>
      <div><h3>The audience</h3><p>Tell us who needs to see the images or edit, and where you plan to share it.</p></div>
      <div><h3>On the day</h3><p>Flag access arrangements, restrictions and anyone the camera needs to find.</p></div>
    </section>
    <ContactFinale />
  </div>;
}
