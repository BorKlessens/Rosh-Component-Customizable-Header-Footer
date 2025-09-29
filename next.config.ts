import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  experimental: {
    optimizePackageImports: ['@/components', '@/config', '@/types']
  },
  images: {
    unoptimized: false,
    domains: [],
    formats: ['image/webp', 'image/avif']
  }
};

export default nextConfig;
