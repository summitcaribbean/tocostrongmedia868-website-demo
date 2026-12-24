import type { MetadataRoute } from 'next';
import { albums, reels } from '@/content/media';
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const routes = ['/', '/albums', '/videos', '/work', '/services', '/about', '/inquire',
    ...albums.map(({ slug }) => '/albums/' + slug), ...reels.map(({ slug }) => '/videos/' + slug)];
  return routes.map((route) => ({ url: new URL(route, origin).href }));
}
