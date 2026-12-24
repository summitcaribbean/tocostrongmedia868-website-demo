'use client';

import Link from 'next/link';
import { Search } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState, type CSSProperties } from 'react';
import { events, mediaSummary, type EventEntry } from '@/content/events';
import { Picture } from './picture';
import { Button } from './ui';

export type Format = 'all' | 'photography' | 'reels';
const formats: [Format, string][] = [['all', 'All coverage'], ['photography', 'Photography'], ['reels', 'Reels']];
const categories = [...new Set(events.map(({ category }) => category))];
const years = [...new Set(events.flatMap(({ year }) => year ?? []))].sort((a, b) => b - a);
const places = [...new Set(events.flatMap(({ place }) => place ?? []))].sort();

function EventCard({ event, preferReel }: { event: EventEntry; preferReel: boolean }) {
  const still = preferReel && event.reel ? event.reel.poster : event.lead;
  const second = event.album?.photos.find((photo) => photo !== still);
  return <Link href={preferReel && event.reel ? '/videos/' + event.slug : event.href} style={{ '--field': event.field } as CSSProperties}>
    <span className={'event-picture' + (second ? ' has-second' : '')}>
      <span className="event-main" data-frame={event.slug}><Picture still={still} sizes="(max-width: 899px) 94vw, 50vw" decorative /></span>
      {second && <span className="event-second"><Picture still={second} sizes="(max-width: 899px) 50vw, 30vw" decorative /></span>}
    </span>
    <span className="event-line"><strong className="face">{event.title}</strong>
      <span>{[event.category, event.location ?? event.when].filter(Boolean).join(', ')}</span><span>{mediaSummary(event)}</span></span>
  </Link>;
}

export function Coverage({ format: initial = 'all' }: { format?: Format }) {
  const [format, setFormat] = useState<Format>(initial);
  const [category, setCategory] = useState('');
  const [year, setYear] = useState('');
  const [place, setPlace] = useState('');
  const [query, setQuery] = useState('');
  const reduce = useReducedMotion();
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const visible = events.filter((event) => {
    const text = [event.title, event.category, event.location, event.summary, event.when].join(' ').toLocaleLowerCase();
    return (format === 'all' || (format === 'photography' ? event.album : event.reel)) && (!category || event.category === category) &&
      (!year || event.year === Number(year)) && (!place || event.place === place) && words.every((word) => text.includes(word));
  });
  const clear = () => { setFormat('all'); setCategory(''); setYear(''); setPlace(''); setQuery(''); };

  return <section className="coverage" aria-labelledby="coverage-results">
    <h2 id="coverage-results" className="sr-only">Browse events</h2>
    <div className="coverage-tools"><div className="wrap">
      <div className="format-tabs" role="group" aria-label="Format">{formats.map(([value, label]) =>
        <button key={value} type="button" className="face" aria-pressed={format === value} onClick={() => setFormat(value)}>{label}</button>)}</div>
      <div className="coverage-filters">
        <label className="coverage-search"><Search size={20} aria-hidden="true" /><span className="sr-only">Search events</span>
          <input type="search" placeholder="Search by event or place" value={query} onChange={(change) => setQuery(change.target.value)} /></label>
        <label><span className="sr-only">Kind of event</span><select value={category} onChange={(change) => setCategory(change.target.value)}>
          <option value="">Any kind</option>{categories.map((entry) => <option key={entry}>{entry}</option>)}</select></label>
        <label><span className="sr-only">Year</span><select value={year} onChange={(change) => setYear(change.target.value)}>
          <option value="">Any year</option>{years.map((entry) => <option key={entry}>{entry}</option>)}</select></label>
        <label><span className="sr-only">Location</span><select value={place} onChange={(change) => setPlace(change.target.value)}>
          <option value="">Anywhere</option>{places.map((entry) => <option key={entry}>{entry}</option>)}</select></label>
        <p role="status">{visible.length} {visible.length === 1 ? 'event' : 'events'}</p>
      </div>
    </div></div>
    <div className="wrap">
      {visible.length ? <ul className={'exhibition count-' + visible.length}>{visible.map((event) =>
        <motion.li key={event.slug} layout={reduce ? false : 'position'} initial={false} transition={{ duration: .6, ease: [.62, .03, .16, 1] }}>
          <EventCard event={event} preferReel={format === 'reels'} /></motion.li>)}</ul> :
        <div className="coverage-empty"><p className="face">Nothing matches that yet.</p><Button onClick={clear}>Show all coverage</Button></div>}
    </div>
  </section>;
}
