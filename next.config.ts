import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    globalNotFound: true,
  },
  output: 'standalone',
  
  // Webpack configuration
  webpack: (config) => {
    // Add path aliases
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': __dirname,
    };
    
    // Keep the existing canvas external configuration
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
