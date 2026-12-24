import { albumOf, reelOf, type Still } from './media';

export type ServiceId = 'photography' | 'videography' | 'both';

/** The three choices the booking form understands. */
export const services: readonly { id: ServiceId; title: string; still: Still }[] = [
  { id: 'photography', title: 'Photography', still: albumOf('carnival-sunday')!.photos[0] },
  { id: 'videography', title: 'Videography', still: reelOf('glow-edition')!.poster },
  { id: 'both', title: 'Combined coverage', still: reelOf('pavement-lime')!.poster },
];

export const booking = (service: ServiceId) => '/inquire?service=' + service;
export const collaboration = '/inquire?project=collaboration';

export type Detail = { involves: string; suits: string; bring: string; options: string[] };

export const details: Record<'photography' | 'videography' | 'combined' | 'promotion', Detail> = {
  photography: {
    involves: 'A photographer moves through the event with your run of show in hand. Portraits, costume and stage detail, the crowd, and the moments you’ve asked for by name.',
    suits: 'Mas bands, fetes, venues, launches and private celebrations.',
    bring: 'The people who must be photographed, and the time each part of the programme starts.',
    options: ['A gallery of the event', 'Early picks for social media', 'Portraits of performers, guests or your team'],
  },
  videography: {
    involves: 'Coverage is planned as a sequence before the day: how it opens, where the energy lifts, who the camera follows and what it ends on.',
    suits: 'Promoters filling the next date, artists, stage shows and brand activations.',
    bring: 'The feeling you’re after, any music you have the rights to, and where people will watch.',
    options: ['A vertical reel', 'A recap of the event', 'A longer edit for a website or screen'],
  },
  combined: {
    involves: 'Stills and motion planned together, so neither one gets in the other’s way and both look like the same event.',
    suits: 'Larger fetes, multi-day Carnival programmes and launches with sponsors to look after.',
    bring: 'One contact person, access details for more than one camera, and your list of sponsors.',
    options: ['Stills and a reel from one brief', 'Coverage across several days', 'A single set of sponsor credits'],
  },
  promotion: {
    involves: 'Pictures prepared for the job they have to do: selling the next ticket, announcing the line-up or thanking the crowd.',
    suits: 'Event promoters, cruise and fete organisers, bars, venues and drinks brands.',
    bring: 'The date you’re promoting, your logo files and the platforms you use most.',
    options: ['Crops for posts, stories and banners', 'Reel covers', 'Images ready for your flyer designer'],
  },
};
