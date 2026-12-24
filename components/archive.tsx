'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { AlbumCard, ReelCard } from './presentation';
import type { Album, Reel } from '@/content/media';

type Entry = { kind: 'album'; item: Album } | { kind: 'reel'; item: Reel };

export function Archive({ albums = [], reels = [] }: { albums?: readonly Album[]; reels?: readonly Reel[] }) {
  const [filter, setFilter] = useState('All');
  const [year, setYear] = useState('');
  const [query, setQuery] = useState('');
  const reduce = useReducedMotion();
  const entries: Entry[] = [...albums.map((item) => ({ kind: 'album' as const, item })),
    ...reels.map((item) => ({ kind: 'reel' as const, item }))];
  const categories = ['All', ...(albums.length && reels.length ? ['Albums', 'Videos'] : []),
    ...new Set(entries.map(({ item }) => item.category))];
  const years = [...new Set(entries.flatMap(({ item }) => item.year ? [item.year] : []))].sort((a, b) => b - a);
  const needle = query.trim().toLocaleLowerCase();
  const visible = entries.filter(({ kind, item }) => (!year || item.year === Number(year)) &&
    (!needle || [item.title, item.category, item.description].join(' ').toLocaleLowerCase().includes(needle)) &&
    (filter === 'All' || filter === item.category ||
    (filter === 'Albums' && kind === 'album') || (filter === 'Videos' && kind === 'reel')));
  const displayedAlbums = visible.flatMap(({ kind, item }) => kind === 'album' ? [item] : []);
  const displayedReels = visible.flatMap(({ kind, item }) => kind === 'reel' ? [item] : []);

  return <section className="shell archive section-bottom" aria-labelledby="archive-results">
    <h2 id="archive-results" className="sr-only">Browse the collection</h2>
    <div className="archive-toolbar">
      <label className="archive-search"><Search size={21} aria-hidden="true" /><span className="sr-only">Search events</span>
        <input type="search" placeholder="Search events" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <div className="archive-meta">
        {years.length > 1 && <label className="year-filter">Event year
          <select value={year} onChange={(event) => setYear(event.target.value)}>
            <option value="">All years</option>{years.map((entry) => <option key={entry}>{entry}</option>)}
          </select>
        </label>}
        <p className="eyebrow" role="status">{visible.length} {visible.length === 1 ? 'entry' : 'entries'}</p>
      </div>
      <div className="filters" role="group" aria-label="Filter the collection">
        {categories.map((category) => <button key={category} type="button" className="toggle-button"
          aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
      </div>
    </div>
    {!visible.length && <p className="credit-line">No entries match these filters.</p>}
    <motion.div key={filter + year} initial={reduce ? false : { y: 8, opacity: .7 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : .22 }}>
      {!!displayedAlbums.length && <div className="contact-sheet">{displayedAlbums.map((album) => <AlbumCard key={album.slug} album={album} />)}</div>}
      {!!displayedReels.length && <div className="reel-index">{displayedReels.map((reel) => <ReelCard key={reel.slug} reel={reel} />)}</div>}
    </motion.div>
  </section>;
}
