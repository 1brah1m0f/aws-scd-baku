import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  headers: async () => [
    { source: '/fonts/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/:dir(logo|spikerler)/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
  ],
  // addresses from earlier versions of the site
  redirects: async () => [
    { source: '/en', destination: '/', permanent: false },
    { source: '/en/rules', destination: '/rules', permanent: false },
    { source: '/qaydalar', destination: '/rules', permanent: false },
  ],
};

export default nextConfig;
