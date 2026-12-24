'use client';

import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { services } from '@/content/services';
import { Picture } from './picture';
import { ButtonLink } from './ui';

export function ServiceDesk() {
  const [active, setActive] = useState(0);
  const service = services[active];
  return <section className={'desk ink-' + service.ink} style={{ '--field': service.field } as CSSProperties} aria-label="Choose a service">
    <div className="desk-pictures" aria-hidden="true">{services.map(({ id, still }, index) =>
      <div key={id} data-active={index === active}><Picture still={still} sizes="(max-width: 899px) 100vw, 45vw" decorative eager={index < 2} /></div>)}</div>
    <div className="wrap desk-body">
      <div className="desk-tabs" role="group" aria-label="Service">{services.map(({ id, title }, index) =>
        <button key={id} type="button" className="face" aria-pressed={index === active} onClick={() => setActive(index)}>{title}</button>)}</div>
      <div className="desk-copy" key={service.id} aria-live="polite">
        <h2 className="sr-only">{service.title}</h2>
        <p className="desk-lead">{service.lead}</p>
        <div className="desk-lists">
          <div><h3>What it involves</h3><ul>{service.involves.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h3>Options to discuss</h3><ul>{service.options.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <p><strong>Who it’s for.</strong> {service.suits}</p>
        <div className="row"><ButtonLink tone={service.ink === 'dark' ? 'ink' : 'gold'} href={'/inquire?service=' + service.id}>Request a quote</ButtonLink>
          <Link href={service.sample.href} className="text-link">{service.sample.text}</Link></div>
      </div>
    </div>
  </section>;
}
