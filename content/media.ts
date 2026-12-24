export const instagram = 'https://www.instagram.com/tocostrongmedia868/';
export const facebook = 'https://www.facebook.com/988046507727299';
export const summit = 'https://summit-marketing-lovat.vercel.app/';

export type Category = 'Carnival' | 'J’ouvert' | 'Live events' | 'Cruise promotions';

export type Still = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where the face or main subject sits, as fractions of the image. Used for every crop. */
  focus: readonly [number, number];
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
  category: Category;
  location?: string;
  year: number;
  description: string;
  photos: readonly Still[];
};

export type Reel = {
  slug: string;
  title: string;
  category: Category;
  year?: number;
  description: string;
  poster: Still;
  file?: Film;
};

function photo(name: string, alt: string, post: string, focus: Still['focus'], width = 720): Still {
  return { src: '/media/photography/' + name + '.webp', alt, width, height: width * 4 / 3, focus,
    publisher: '@trinitube868', source: 'https://www.instagram.com/trinitube868/p/' + post + '/' };
}

function reel(slug: string, title: string, category: Category, year: number | undefined, description: string,
  alt: string, account: string, post: string, focus: Still['focus']): Reel {
  return { slug, title, category, year, description, poster: {
    src: '/media/posters/' + slug + '.webp', alt, width: 720, height: 1280, focus,
    publisher: '@' + account, source: 'https://www.instagram.com/' + account + '/reel/' + post + '/',
  } };
}

export const albums: readonly Album[] = [
  {
    slug: 'carnival-sunday', title: 'Carnival Sunday', category: 'Carnival', location: 'Tobago', year: 2026,
    description: 'Colour, intricate beadwork and a portrait from Carnival Sunday in Tobago. The original post tags Fog Angels Carnival.',
    photos: [
      photo('sunday-01', 'A masquerader in a blue beaded headpiece and a turquoise and purple costume', 'DhObJ34oNCw', [0.48, 0.23], 1080),
      photo('sunday-02', 'Close portrait of a smiling masquerader wearing a blue beaded headpiece', 'DhObJ34oNCw', [0.49, 0.31], 1080),
    ],
  },
  {
    slug: 'beach-to-beach', title: 'Beach to Beach', category: 'Carnival', location: 'Tobago', year: 2026,
    description: 'Street-level moments from Tobago’s Carnival Monday wear parade between Store Bay and Pigeon Point.',
    photos: [
      photo('beach-01', 'A smiling masquerader raises an arm in a crowded street', 'DhQLFAppfPN', [0.58, 0.15]),
      photo('beach-02', 'A closer frame of the masquerader smiling with her arm raised', 'DhQLFAppfPN', [0.55, 0.28]),
      photo('beach-03', 'A participant in an orange costume smiles on the road', 'DhDQ8fxFh8u', [0.55, 0.23]),
      photo('beach-04', 'A participant holds an open orange fan among the Carnival crowd', 'DhDQ8fxFh8u', [0.54, 0.24]),
      photo('beach-05', 'A participant in a white mesh outfit walks in the procession', 'DhDQ8fxFh8u', [0.52, 0.28]),
    ],
  },
  {
    slug: 'wicked-jab', title: 'Wicked Jab', category: 'J’ouvert', year: 2026,
    description: 'Two pairs of street portraits from Wicked Jab, shared on Instagram with J’ouvert Jumbeez tagged.',
    photos: [
      photo('jab-01', 'A J’ouvert participant in dark sunglasses walks through the crowd', 'DhSu5rCJX11', [0.51, 0.19], 1080),
      photo('jab-02', 'A J’ouvert participant looks down amid a street crowd', 'DhSu5rCJX11', [0.46, 0.24], 1080),
      photo('jab-03', 'A participant in a black T-shirt looks toward the camera', 'DhIbCsUln7q', [0.45, 0.2]),
      photo('jab-04', 'A street portrait of a participant in a black T-shirt with eyes lowered', 'DhIbCsUln7q', [0.46, 0.21]),
    ],
  },
  {
    slug: 'san-fernando-city-week', title: 'San Fernando City Week', category: 'J’ouvert', location: 'San Fernando', year: 2026,
    description: 'Two frames from San Fernando City Week J’ouvert, published as an Instagram carousel.',
    photos: [
      photo('city-01', 'A participant in a red top with sunglasses turns toward the camera', 'DhLa2oTlnnd', [0.53, 0.22]),
      photo('city-02', 'A participant in a red top and dark sunglasses smiles in the street', 'DhLa2oTlnnd', [0.46, 0.21]),
    ],
  },
];

export const reels: readonly Reel[] = [
  reel('pavement-lime', 'Pavement Lime', 'Live events', 2026, 'Next 99.1 FM’s Pavement Lime for Tobago Carnival 2026.',
    'A crowd with raised hands at Pavement Lime', 'tocostrongmedia868', 'DhSpx5Jqtmk', [0.55, 0.36]),
  reel('carnival-sunday', 'Carnival Sunday', 'Carnival', 2026, 'A Tobago Carnival 2026 reel shared by TriniTube 868.',
    'A costumed masquerader against a bright festival backdrop', 'trinitube868', 'DhSsDCHJSUh', [0.48, 0.28]),
  reel('wicked-jab', 'Wicked Jab', 'J’ouvert', 2026, 'A street-level reel from Wicked Jab 2026.',
    'A J’ouvert participant standing on a street among festivalgoers', 'trinitube868', 'DhStpnghox2', [0.55, 0.25]),
  reel('awol', 'AWOL Tobago', 'Live events', undefined, 'A Tobago recap published by the AWOL event account.',
    'A participant in a white fringed outfit at a gathering', 'awol.tt', 'DhQiBwfRu7w', [0.4, 0.26]),
  reel('glow-edition', 'Glow Edition', 'Cruise promotions', 2027, 'A Booze & Bacchanal event promotion shared on the feed.',
    'A guest in an orange dress raises an arm under violet light', 'tocostrongmedia868', 'DhSqVEBqB0o', [0.57, 0.34]),
  reel('trini-soca-cruise', 'Trini Soca Cruise', 'Cruise promotions', 2027, 'A Harbour Master cruise promotion shared on the feed.',
    'A smiling cruise guest in oversized red sunglasses', 'tocostrongmedia868', 'DhSoBgWqgEF', [0.44, 0.23]),
];

export const photography = albums.flatMap((album) => album.photos);
export const albumOf = (slug: string) => albums.find((album) => album.slug === slug);
export const reelOf = (slug: string) => reels.find((reel) => reel.slug === slug);
