import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { instagram } from '@/content/media';
import { Board } from './board';

type Tone = 'gold' | 'line' | 'ink';

export function ButtonLink({ tone = 'gold', children, className = '', ...props }: ComponentProps<typeof Link> & { tone?: Tone }) {
  return <Link {...props} className={'cut cut-' + tone + ' ' + className}><span>{children}</span></Link>;
}

export function Button({ tone = 'gold', children, className = '', ...props }: ComponentProps<'button'> & { tone?: Tone }) {
  return <button type="button" {...props} className={'cut cut-' + tone + ' ' + className}><span>{children}</span></button>;
}

export function External({ href, children, tone, className = '' }: { href: string; children: ReactNode; tone?: Tone; className?: string }) {
  const content = <>{children}<ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" /><span className="sr-only"> (opens a new tab)</span></>;
  return <a href={href} target="_blank" rel="noreferrer" className={(tone ? 'cut cut-' + tone : 'text-link') + ' ' + className}>
    {tone ? <span>{content}</span> : content}</a>;
}

export function Closer({ service }: { service?: 'photography' | 'videography' }) {
  return <section className="closer" aria-labelledby="closer-title">
    <div className="wrap closer-grid">
      <Board name="date" id="closer-title" />
      <div className="closer-copy">
        <p>Tell us what’s on, where, and what you want people to feel when they see it. You’ll have a clear enquiry ready to send in a couple of minutes.</p>
        <div className="row"><ButtonLink tone="ink" href={'/inquire' + (service ? '?service=' + service : '')}>Book coverage</ButtonLink>
          <External href={instagram}>Message on Instagram</External></div>
      </div>
    </div>
  </section>;
}
