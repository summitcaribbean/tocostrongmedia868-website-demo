import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: { formats: ['image/webp', 'image/avif'], minimumCacheTTL: 86400 },
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};

export default nextConfig;
