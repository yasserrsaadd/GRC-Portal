import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    globalNotFound: true,
  },
  output: 'standalone',

  webpack: (config) => {
    config.externals.push({
      canvas: 'commonjs canvas',
    });

    return config;
  },
};

export default nextConfig;
