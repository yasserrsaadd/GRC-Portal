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

  turbopack: {
    resolveAlias: {
      "@/utils": "./lib/utils",
      "@/api": "./lib/api",
      "@/types": "./lib/types",
      "@/stores": "./lib/stores",
      "@/constants": "./lib/constants",
    },
  },
};

export default nextConfig;
