import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  basePath: '/mechu',
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
