export const instagram = 'https://www.instagram.com/tocostrongmedia868/';
export const facebook = 'https://www.facebook.com/988046507727299';
export const summit = 'https://summit-marketing-lovat.vercel.app/';

export type Still = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position: string;
  source: string;
  publisher: string;
};

export type Film = {
  mp4: string;
  webm?: string;
  mobileMp4?: string;
  poster: Still;
  captions?: string;
  hasAudio?: boolean;
};

export type Album = {
  slug: string;
  title: string;
  category: 'Carnival' | 'J’ouvert';
  location?: string;
  year: number;
  description: string;
  photos: readonly Still[];
};

export type Reel = {
  slug: string;
  title: string;
  category: 'Carnival' | 'Live events' | 'Cruise promotions';
  year?: number;
  description: string;
  poster: Still;
  file?: Film;
};

function photo(name: string, alt: string, post: string, width = 720, position = '50% 35%'): Still {
  return { src: '/media/photography/' + name + '.webp', alt, width, height: width * 4 / 3, position,
    publisher: '@trinitube868', source: 'https://www.instagram.com/trinitube868/p/' + post + '/' };
}

function reel(slug: string, title: string, category: Reel['category'], year: number | undefined, description: string,
  alt: string, account: string, post: string, position = '50% 40%'): Reel {
  return { slug, title, category, year, description, poster: {
    src: '/media/posters/' + slug + '.webp', alt, width: 720, height: 1280, position,
    publisher: '@' + account, source: 'https://www.instagram.com/' + account + '/reel/' + post + '/',
  } };
}

export const albums: readonly Album[] = [
  {
    slug: 'carnival-sunday', title: 'Carnival Sunday', category: 'Carnival', location: 'Tobago', year: 2026,
    description: 'Colour, intricate beadwork and a portrait from Carnival Sunday in Tobago. The original post tags Fog Angels Carnival.',
    photos: [
      photo('sunday-01', 'A masquerader in a blue beaded headpiece and a turquoise and purple costume', 'DhObJ34oNCw', 1080, '50% 24%'),
      photo('sunday-02', 'Close portrait of a smiling masquerader wearing a blue beaded headpiece', 'DhObJ34oNCw', 1080),
    ],
  },
  {
    slug: 'beach-to-beach', title: 'Beach to Beach', category: 'Carnival', location: 'Tobago', year: 2026,
    description: 'Street-level moments from Tobago’s Carnival Monday wear parade between Store Bay and Pigeon Point.',
    photos: [
      photo('beach-01', 'A smiling masquerader raises an arm in a crowded street', 'DhQLFAppfPN'),
      photo('beach-02', 'A closer frame of the masquerader smiling with her arm raised', 'DhQLFAppfPN'),
      photo('beach-03', 'A participant in an orange costume smiles on the road', 'DhDQ8fxFh8u'),
      photo('beach-04', 'A participant holds an open orange fan among the Carnival crowd', 'DhDQ8fxFh8u'),
      photo('beach-05', 'A participant in a white mesh outfit walks in the procession', 'DhDQ8fxFh8u'),
    ],
  },
  {
    slug: 'wicked-jab', title: 'Wicked Jab', category: 'J’ouvert', year: 2026,
    description: 'Two pairs of street portraits from Wicked Jab, shared on Instagram with J’ouvert Jumbeez tagged.',
    photos: [
      photo('jab-01', 'A J’ouvert participant in dark sunglasses walks through the crowd', 'DhSu5rCJX11', 1080),
      photo('jab-02', 'A J’ouvert participant looks down amid a street crowd', 'DhSu5rCJX11', 1080),
      photo('jab-03', 'A participant in a black T-shirt looks toward the camera', 'DhIbCsUln7q'),
      photo('jab-04', 'A street portrait of a participant in a black T-shirt with eyes lowered', 'DhIbCsUln7q'),
    ],
  },
  {
    slug: 'san-fernando-city-week', title: 'San Fernando City Week', category: 'J’ouvert', location: 'San Fernando', year: 2026,
    description: 'Two frames from San Fernando City Week J’ouvert, published as an Instagram carousel.',
    photos: [
      photo('city-01', 'A participant in a red top with sunglasses turns toward the camera', 'DhLa2oTlnnd'),
      photo('city-02', 'A participant in a red top and dark sunglasses smiles in the street', 'DhLa2oTlnnd'),
    ],
  },
];

export const reels: readonly Reel[] = [
  reel('pavement-lime', 'Pavement Lime', 'Live events', 2026, 'Next 99.1 FM’s Pavement Lime for Tobago Carnival 2026.',
    'A crowd with raised hands at Pavement Lime', 'tocostrongmedia868', 'DhSpx5Jqtmk'),
  reel('carnival-sunday', 'Carnival Sunday', 'Carnival', 2026, 'A Tobago Carnival 2026 reel shared by TriniTube 868.',
    'A costumed masquerader against a bright festival backdrop', 'trinitube868', 'DhSsDCHJSUh'),
  reel('wicked-jab', 'Wicked Jab', 'Carnival', 2026, 'A street-level reel from Wicked Jab 2026.',
    'A J’ouvert participant standing on a street among festivalgoers', 'trinitube868', 'DhStpnghox2'),
  reel('awol', 'AWOL Tobago', 'Live events', undefined, 'A Tobago recap published by the AWOL event account.',
    'A participant in a white fringed outfit at a gathering', 'awol.tt', 'DhQiBwfRu7w'),
  reel('glow-edition', 'Glow Edition', 'Cruise promotions', 2027, 'A Booze & Bacchanal event promotion shared on the feed.',
    'A guest in an orange dress raises an arm under violet light', 'tocostrongmedia868', 'DhSqVEBqB0o'),
  reel('trini-soca-cruise', 'Trini Soca Cruise', 'Cruise promotions', 2027, 'A Harbour Master cruise promotion shared on the feed.',
    'A smiling cruise guest in oversized red sunglasses', 'tocostrongmedia868', 'DhSoBgWqgEF'),
];

export const heroPhoto = albums[0].photos[0];
export const photography = albums.flatMap((album) => album.photos);
// Populate with cleared, music-free or supplied files when the masters arrive.
export const films: { hero?: Film; showreel?: Film } = {};
