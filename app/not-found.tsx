import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/presentation';

export default function NotFound() {
  return <><PageIntro label="404" title="Page missing" description="This page could not be found." />
    <div className="site-shell section-bottom"><Link href="/" className="button button-accent">Back home <ArrowUpRight size={17} /></Link></div></>;
}
