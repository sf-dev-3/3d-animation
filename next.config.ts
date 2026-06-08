import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['gsap', 'framer-motion', 'three'],
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  devIndicators: {
    position: 'bottom-right',
  },
};

export default nextConfig;