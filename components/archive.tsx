'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { AlbumCard, ReelCard } from './presentation';
import type { Album, Reel } from '@/content/media';

type Entry = { kind: 'album'; item: Album } | { kind: 'reel'; item: Reel };

export function Archive({ albums = [], reels = [] }: { albums?: readonly Album[]; reels?: readonly Reel[] }) {
  const [filter, setFilter] = useState('All');
  const [year, setYear] = useState('');
  const reduce = useReducedMotion();
  const entries: Entry[] = [...albums.map((item) => ({ kind: 'album' as const, item })),
    ...reels.map((item) => ({ kind: 'reel' as const, item }))];
  const categories = ['All', ...(albums.length && reels.length ? ['Albums', 'Videos'] : []),
    ...new Set(entries.map(({ item }) => item.category))];
  const years = [...new Set(entries.flatMap(({ item }) => item.year ? [item.year] : []))].sort((a, b) => b - a);
  const visible = entries.filter(({ kind, item }) => (!year || item.year === Number(year)) &&
    (filter === 'All' || filter === item.category ||
    (filter === 'Albums' && kind === 'album') || (filter === 'Videos' && kind === 'reel')));

  return <section className="site-shell archive section-bottom" aria-labelledby="archive-results">
    <h2 id="archive-results" className="sr-only">Browse the collection</h2>
    <div className="archive-toolbar">
      <div className="filters" role="group" aria-label="Filter the collection">
        {categories.map((category) => <button key={category} type="button" className="toggle-button"
          aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
      </div>
      <div className="archive-meta">
        {years.length > 1 && <label className="year-filter">Event year
          <select value={year} onChange={(event) => setYear(event.target.value)}>
            <option value="">All years</option>{years.map((entry) => <option key={entry}>{entry}</option>)}
          </select>
        </label>}
        <p className="eyebrow" role="status">{visible.length} {visible.length === 1 ? 'entry' : 'entries'}</p>
      </div>
    </div>
    {!visible.length && <p className="credit-line">No entries match these filters.</p>}
    <motion.div key={filter + year} initial={{ opacity: reduce ? 1 : 0.5, y: reduce ? 0 : 7 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.24 }} className={visible.every(({ kind }) => kind === 'reel') ? 'reel-grid' : 'album-grid'}>
      {visible.map(({ kind, item }) => kind === 'album'
        ? <AlbumCard key={'album-' + item.slug} album={item} />
        : <ReelCard key={'reel-' + item.slug} reel={item} />)}
    </motion.div>
  </section>;
}
