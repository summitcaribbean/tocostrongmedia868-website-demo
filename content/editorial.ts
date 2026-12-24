import { albums, reels, type Still } from './media';

export type Chapter = {
  title: string;
  context: string;
  text: string;
  lead: Still;
  inset: Still;
  href: string;
  action: string;
  palette: string;
};

export const chapters: readonly Chapter[] = [
  {
    title: 'Mas on the move', context: 'Carnival / Tobago', palette: 'lagoon',
    text: 'From the beaded headpieces of Carnival Sunday to Monday wear on the road between Store Bay and Pigeon Point.',
    lead: albums[0].photos[1], inset: albums[1].photos[1], href: '/albums/beach-to-beach', action: 'Explore Beach to Beach',
  },
  {
    title: 'Into the jab', context: 'J’ouvert / Wicked Jab', palette: 'clay',
    text: 'Street portraits from Wicked Jab bring the people, the paint and the quieter moments into focus.',
    lead: albums[2].photos[0], inset: albums[2].photos[3], href: '/albums/wicked-jab', action: 'Explore Wicked Jab',
  },
  {
    title: 'Where the crowd gathers', context: 'Live events / Crown Point', palette: 'plum',
    text: 'From Pelican Plaza, the Pavement Lime crowd brings Tobago Carnival into the street.',
    lead: reels[0].poster, inset: reels[3].poster, href: '/videos/pavement-lime', action: 'Explore Pavement Lime',
  },
];

export const frames = [
  { title: 'Beach to Beach', context: 'Tobago Carnival', detail: 'A raised arm opens the frame and draws the eye into the crowd behind.',
    still: albums[1].photos[1], href: '/albums/beach-to-beach', palette: 'clay' },
  { title: 'Carnival Sunday', context: 'Tobago Carnival', detail: 'Look closer at the beadwork that catches the light around the eyes.',
    still: albums[0].photos[1], href: '/albums/carnival-sunday', palette: 'lagoon' },
  { title: 'Wicked Jab', context: 'J’ouvert', detail: 'A glance away from the camera changes the rhythm of the portrait.',
    still: albums[2].photos[1], href: '/albums/wicked-jab', palette: 'plum' },
  { title: 'City Week', context: 'San Fernando J’ouvert', detail: 'A street portrait puts the celebration around the subject in view.',
    still: albums[3].photos[1], href: '/albums/san-fernando-city-week', palette: 'clay' },
] as const;

export const eventBulletins = [
  { title: 'Trini Soca Cruise', date: '2027-01-23', location: 'Harbour Master / Cocorite', href: '/videos/trini-soca-cruise',
    listing: 'https://islandetickets.com/event/Trini-Soca-Cruise-2027' },
  { title: 'Booze & Bacchanal Glow Edition', date: '2027-02-02', location: 'Harbour Master / Port of Spain', href: '/videos/glow-edition',
    listing: 'https://www.eventbrite.com/e/boozebacchanal-trinidad-carnival-tickets-2006803872404' },
] as const;

export const services = [
  { title: 'Photography', slug: 'photography', sample: '/albums', sampleLabel: 'See photo albums', still: albums[1].photos[4],
    detail: 'For promoters, bands and hosts who need a set of images people can find again. Share the run of show, access details and the people or moments you want covered.',
    palette: 'lagoon' },
  { title: 'Videography', slug: 'videography', sample: '/videos', sampleLabel: 'See the reels', still: reels[4].poster,
    detail: 'For live events, brand activations and private occasions. Tell us what will happen, how you want the edit to feel and where it will be shared.',
    palette: 'plum' },
] as const;
