import { eventOf } from './events';
import { albumOf, reelOf, type Still } from './media';

export type ServiceId = 'photography' | 'videography' | 'both';
export type Service = { id: ServiceId; title: string; lead: string; involves: string[]; suits: string; options: string[]; still: Still; field: string;
  ink: 'light' | 'dark'; sample: { href: string; text: string } };

export const services: readonly Service[] = [
  {
    id: 'photography', title: 'Photography', field: '#0b5f6e', ink: 'light', still: albumOf('carnival-sunday')!.photos[0],
    lead: 'Still pictures from the road, the stage and the crowd. The camera works close, so faces, costume and reactions come first.',
    involves: ['Portraits and candid frames taken inside the event', 'Costume, stage and venue detail', 'The guests, the crowd and the moments on your run of show'],
    suits: 'Mas bands, promoters, venues, brands and hosts who want pictures people will look for, save and share.',
    options: ['A gallery of the event', 'A first set of highlights for social', 'Portraits of performers, guests or your team', 'Crops for posts, stories and flyers'],
    sample: { href: '/albums', text: 'See the photo albums' },
  },
  {
    id: 'videography', title: 'Videography', field: '#4b2380', ink: 'light', still: reelOf('glow-edition')!.poster,
    lead: 'Moving coverage for events that need energy on screen: the build-up, the crowd, the performance and the faces in between.',
    involves: ['Footage of the crowd, the stage and the atmosphere', 'Arrivals, performances and the moments you flag in advance', 'An edit shaped around where people will watch it'],
    suits: 'Promoters filling the next event, brands running an activation, and anyone who wants the night to be felt as well as seen.',
    options: ['A vertical reel for Instagram', 'A recap of the event', 'Short promo clips ahead of the next one', 'A longer edit for a website or a screen'],
    sample: { href: '/videos', text: 'See the reels' },
  },
  {
    id: 'both', title: 'Both together', field: eventOf('pavement-lime').field, ink: 'dark', still: reelOf('pavement-lime')!.poster,
    lead: 'One brief for stills and motion. Agree early on who needs what, so each camera is in the right place at the right time.',
    involves: ['One plan for photographs and footage', 'A shared run of show and one point of contact on your side', 'Pictures and edits that look like the same event'],
    suits: 'Larger fetes, festivals and launches where the pictures go out first and the film keeps the event alive afterwards.',
    options: ['A gallery and a reel from the same event', 'Stills pulled for the flyer, footage cut for the promo', 'Coverage across more than one day'],
    sample: { href: '/work', text: 'See all coverage' },
  },
];
