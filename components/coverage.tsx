'use client';

import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState, type CSSProperties } from 'react';
import { events, mediaSummary, type EventEntry } from '@/content/events';
import { Picture } from './picture';
import { Button } from './ui';

export type Format = 'all' | 'photography' | 'reels';
const formats: [Format, string][] = [['all', 'All coverage'], ['photography', 'Photography'], ['reels', 'Reels']];
const categories = [...new Set(events.map(({ category }) => category))];
const years = [...new Set(events.flatMap(({ year }) => year ?? []))].sort((a, b) => b - a);
const places = [...new Set(events.flatMap(({ place }) => place ?? []))].sort();
/** How many events show before "Show more". The archive is built to keep growing. */
const PAGE = 12;

type Filters = { q: string; kind: string; year: string; place: string };
const none: Filters = { q: '', kind: '', year: '', place: '' };

function linkFor(event: EventEntry, reels: boolean) { return reels && event.reel ? '/videos/' + event.slug : event.href; }

function EventCard({ event, reels, lead }: { event: EventEntry; reels: boolean; lead: boolean }) {
  const still = reels && event.reel ? event.reel.poster : event.lead;
  const others = event.album?.photos.filter((photo) => photo !== still) ?? [];
  return <Link href={linkFor(event, reels)} style={{ '--field': event.field } as CSSProperties}>
    <span className={'event-picture has-' + Math.min(2, others.length)}>
      <span className="event-main" data-frame={event.slug}><Picture still={still} sizes={lead ? '(max-width: 899px) 94vw, 46vw' : '(max-width: 899px) 94vw, 42vw'} decorative preload={lead} /></span>
      {others.filter((_, order) => order === 0 || order === Math.ceil(others.length / 2)).slice(0, 2).map((photo, order) => <span key={photo.src} className={'event-extra extra-' + (order + 1)}><Picture still={photo} sizes="(max-width: 899px) 46vw, 30vw" decorative /></span>)}
    </span>
    <span className="event-line"><strong className="face">{event.title}</strong>
      <span>{[event.category, event.location ?? event.when].filter(Boolean).join(', ')}</span><span>{mediaSummary(event)}</span></span>
  </Link>;
}

export function Coverage({ format: initial = 'all' }: { format?: Format }) {
  const [format, setFormat] = useState<Format>(initial);
  const [filters, setFilters] = useState<Filters>(none);
  const [view, setView] = useState<'wall' | 'list'>('wall');
  const [shown, setShown] = useState(PAGE);
  const [peek, setPeek] = useState<EventEntry | null>(null);
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();

  // Filters live in the address, so a search can be shared or returned to.
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const timer = window.setTimeout(() => {
      setFilters({ q: query.get('q') ?? '', kind: query.get('kind') ?? '', year: query.get('year') ?? '', place: query.get('place') ?? '' });
      const asked = query.get('format');
      if (formats.some(([value]) => value === asked)) setFormat(asked as Format);
      if (query.get('view') === 'list') setView('list');
      setReady(true);
    });
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!ready) return;
    const query = new URLSearchParams();
    if (format !== initial) query.set('format', format);
    for (const [key, value] of Object.entries(filters)) if (value.trim()) query.set(key, value.trim());
    if (view === 'list') query.set('view', view);
    const next = location.pathname + (query.size ? '?' + query : '');
    if (next !== location.pathname + location.search) history.replaceState(history.state, '', next);
  }, [ready, format, filters, view, initial]);

  const set = (key: keyof Filters, value: string) => { setFilters((current) => ({ ...current, [key]: value })); setShown(PAGE); };
  const clear = () => { setFormat('all'); setFilters(none); setShown(PAGE); };
  const words = filters.q.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const matches = events.filter((event) => {
    const text = [event.title, event.category, event.location, event.summary, event.when].join(' ').toLocaleLowerCase();
    return (format === 'all' || (format === 'photography' ? event.album : event.reel)) && (!filters.kind || event.category === filters.kind) &&
      (!filters.year || event.year === Number(filters.year)) && (!filters.place || event.place === filters.place) && words.every((word) => text.includes(word));
  });
  const visible = matches.slice(0, shown);
  const filtered = words.length > 0 || !!filters.kind || !!filters.year || !!filters.place;
  const motionProps = { initial: reduce ? false as const : { opacity: 0 }, animate: { opacity: 1 }, exit: reduce ? undefined : { opacity: 0, pointerEvents: 'none' as const, transition: { duration: .25 } }, transition: { duration: reduce ? 0 : .5, ease: [.62, .03, .16, 1] as const } };

  return <section className="coverage" aria-labelledby="coverage-results">
    <h2 id="coverage-results" className="sr-only">Browse events</h2>
    <div className="coverage-tools"><div className="wrap">
      <div className="format-tabs" role="group" aria-label="Format">{formats.map(([value, label]) =>
        <button key={value} type="button" className="face" aria-pressed={format === value} onClick={() => { setFormat(value); setShown(PAGE); }}>{label}</button>)}</div>
      <div className="coverage-filters">
        <label className="coverage-search"><Search size={20} aria-hidden="true" /><span className="sr-only">Search events</span>
          <input type="search" placeholder="Search by event or place" value={filters.q} onChange={(change) => set('q', change.target.value)} /></label>
        <label><span className="sr-only">Kind of event</span><select value={filters.kind} onChange={(change) => set('kind', change.target.value)}>
          <option value="">Any kind</option>{categories.map((entry) => <option key={entry}>{entry}</option>)}</select></label>
        <label><span className="sr-only">Year</span><select value={filters.year} onChange={(change) => set('year', change.target.value)}>
          <option value="">Any year</option>{years.map((entry) => <option key={entry}>{entry}</option>)}</select></label>
        <label><span className="sr-only">Location</span><select value={filters.place} onChange={(change) => set('place', change.target.value)}>
          <option value="">Anywhere</option>{places.map((entry) => <option key={entry}>{entry}</option>)}</select></label>
      </div>
    </div></div>
    <div className="wrap">
      <div className="coverage-count"><p role="status">{matches.length} {matches.length === 1 ? 'event' : 'events'}</p>
        {filtered && <button type="button" className="text-link" onClick={clear}><X size={16} aria-hidden="true" /> Clear filters</button>}
        <div role="group" aria-label="Layout">{(['wall', 'list'] as const).map((value) =>
          <button key={value} type="button" aria-pressed={view === value} onClick={() => { setView(value); setPeek(null); }}>{value === 'wall' ? 'Pictures' : 'List'}</button>)}</div></div>
      {!matches.length ? <div className="coverage-empty"><p className="face">No events match that yet.</p>
        <p>Try a shorter search, or look through everything.</p><Button onClick={clear}>Show all coverage</Button></div> :
        view === 'wall' ? <ul className={'exhibition count-' + visible.length + (filtered ? ' is-filtered' : '')}>
          <AnimatePresence initial={false} mode="popLayout">{visible.map((event, index) =>
            <motion.li key={event.slug} layout={reduce ? false : 'position'} {...motionProps}><EventCard event={event} reels={format === 'reels'} lead={index === 0} /></motion.li>)}</AnimatePresence></ul> :
          <div className="event-index" onPointerLeave={() => setPeek(null)}>
            <ul>{visible.map((event) => <li key={event.slug}><Link href={linkFor(event, format === 'reels')} onPointerEnter={() => setPeek(event)} onFocus={() => setPeek(event)}>
              <strong className="face">{event.title}</strong><span>{event.category}</span><span>{event.location ?? 'Trinidad & Tobago'}</span><span>{event.when ?? ''}</span><span>{mediaSummary(event)}</span></Link></li>)}</ul>
            {peek && <div className="event-peek" aria-hidden="true"><Picture key={peek.slug} still={peek.lead} sizes="22vw" decorative /></div>}
          </div>}
      {shown < matches.length && <div className="coverage-more"><Button tone="line" onClick={() => setShown(shown + PAGE)}>Show more events</Button></div>}
    </div>
  </section>;
}
