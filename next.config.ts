import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/mechu',
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
