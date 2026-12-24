import { albumOf, reelOf, type Album, type Category, type Reel, type Still } from './media';

/** One entry per event. Photo albums and reels from the same event live together here. */
export type EventEntry = {
  slug: string;
  title: string;
  category: Category;
  location?: string;
  /** The area used by the location filter. */
  place?: string;
  /** Printed exactly as the published listing supports it. */
  when?: string;
  year?: number;
  summary: string;
  story: string;
  /** Flat colour lifted from the event's own photographs, and the ink that reads on it. */
  field: string;
  ink: 'light' | 'dark';
  album?: Album;
  reel?: Reel;
  promotion?: { date: string; venue: string; listing: string };
  lead: Still;
  href: string;
};

type Draft = Omit<EventEntry, 'album' | 'reel' | 'lead' | 'href'> & { lead?: number };

function entry({ lead = 0, ...draft }: Draft): EventEntry {
  const album = albumOf(draft.slug);
  const reel = reelOf(draft.slug);
  const still = album?.photos[lead] ?? reel?.poster;
  if (!still) throw new Error('No media for ' + draft.slug);
  return { ...draft, album, reel, lead: still, href: (album ? '/albums/' : '/videos/') + draft.slug };
}

export const events: readonly EventEntry[] = [
  entry({
    slug: 'beach-to-beach', title: 'Beach to Beach', category: 'Carnival', location: 'Tobago', place: 'Tobago', when: '2 November 2026', year: 2026,
    field: '#cb3219', ink: 'light', lead: 2,
    summary: 'Monday wear on the road from Store Bay to Pigeon Point.',
    story: 'The Monday wear parade runs the coast between Store Bay and Pigeon Point. Five frames from the road: fans out, cups up, arms in the air.',
  }),
  entry({
    slug: 'pavement-lime', title: 'Pavement Lime', category: 'Live events', location: 'Crown Point, Tobago', place: 'Tobago', when: '28 October 2026', year: 2026,
    field: '#f3b51f', ink: 'dark',
    summary: 'Next 99.1 FM fills Pelican Plaza for Tobago Carnival.',
    story: 'Next 99.1 FM’s Pavement Lime at Pelican Plaza, Crown Point. One man in the middle of it, arms out, mouth wide open, with the whole crowd behind him.',
  }),
  entry({
    slug: 'carnival-sunday', title: 'Carnival Sunday', category: 'Carnival', location: 'Tobago', place: 'Tobago', when: 'Tobago Carnival 2026', year: 2026,
    field: '#0b5f6e', ink: 'light', lead: 1,
    summary: 'Turquoise beadwork and violet feathers, close enough to count the stones.',
    story: 'Full costume, close up. These portraits stay near enough to read every bead in the headpiece. The original post tags Fog Angels Carnival.',
  }),
  entry({
    slug: 'wicked-jab', title: 'Wicked Jab', category: 'J’ouvert', when: '2026', year: 2026,
    field: '#1d130d', ink: 'light', lead: 0,
    summary: 'Dark shades, wet mud and the look you only get at J’ouvert.',
    story: 'J’ouvert at arm’s length. Four portraits from inside the crowd, with the mud still running. The original posts tag J’ouvert Jumbeez.',
  }),
  entry({
    slug: 'san-fernando-city-week', title: 'San Fernando City Week', category: 'J’ouvert', location: 'San Fernando', place: 'San Fernando', when: 'City Week 2026', year: 2026,
    field: '#b3121d', ink: 'light', lead: 1,
    summary: 'Red shirts and big smiles on a San Fernando street.',
    story: 'City Week J’ouvert brings the crowd into the streets of San Fernando. Two frames of the same smile, a second apart.',
  }),
  entry({
    slug: 'awol', title: 'AWOL Tobago', category: 'Live events', location: 'Tobago', place: 'Tobago',
    field: '#c8d8d2', ink: 'dark',
    summary: 'A beach recap, published by the AWOL event account.',
    story: 'White crochet and sand underfoot. This recap was published by the event’s own account.',
  }),
  entry({
    slug: 'trini-soca-cruise', title: 'Trini Soca Cruise', category: 'Cruise promotions', location: 'Harbour Master, Cocorite', place: 'Cocorite', when: '23 January 2027', year: 2027,
    field: '#6b5aa6', ink: 'light',
    summary: 'A promo reel for the January sailing out of Cocorite.',
    story: 'A promotional reel for the cruise, shared on the Toco Strong feed ahead of the January sailing.',
    promotion: { date: '2027-01-23', venue: 'Harbour Master, Cocorite', listing: 'https://islandetickets.com/event/Trini-Soca-Cruise-2027' },
  }),
  entry({
    slug: 'glow-edition', title: 'Glow Edition', category: 'Cruise promotions', location: 'Harbour Master, Port of Spain', place: 'Port of Spain', when: '2 February 2027', year: 2027,
    field: '#4b2380', ink: 'light',
    summary: 'A promo reel for Booze & Bacchanal, lit in violet.',
    story: 'A promotional reel for Booze & Bacchanal: Glow Edition, shared on the Toco Strong feed ahead of the February sailing.',
    promotion: { date: '2027-02-02', venue: 'Harbour Master, Port of Spain', listing: 'https://www.eventbrite.com/e/boozebacchanal-trinidad-carnival-tickets-2006803872404' },
  }),
];

export const eventOf = (slug: string) => {
  const found = events.find((event) => event.slug === slug);
  if (!found) throw new Error('Unknown event ' + slug);
  return found;
};

export const albumEvents = events.filter((event) => event.album);
export const reelEvents = events.filter((event) => event.reel);

export function mediaSummary({ album, reel }: EventEntry) {
  const photos = album ? album.photos.length + ' photographs' : '';
  if (photos && reel) return photos + ' and a reel';
  return photos || 'One reel';
}
