import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // köhnə linklər işləsin
  redirects: async () => [
    { source: '/en', destination: '/', permanent: false },
    { source: '/en/rules', destination: '/rules', permanent: false },
    { source: '/qaydalar', destination: '/rules', permanent: false },
  ],
};

export default nextConfig;
