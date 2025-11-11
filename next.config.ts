import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Skip type checking during Docker builds to reduce memory usage
    // Type checking should be done in CI/CD before the build step
    ignoreBuildErrors: process.env.SKIP_TYPE_CHECK === 'true',
  },
  experimental: {
    globalNotFound: true,
  },
  output: 'standalone',
  
  // Development proxy to handle CORS issues
  async rewrites() {
    if (process.env.NODE_ENV === 'development' && process.env.DEV_PROXY_TARGET) {
      return [
        {
          source: '/api/proxy/:path*',
          destination: `${process.env.DEV_PROXY_TARGET}/:path*`,
        },
      ];
    }
    if (process.env.NODE_ENV === 'development') {
      console.warn('DEV_PROXY_TARGET environment variable is not set. API proxy will not be enabled.');
    }
    return [];
  },
  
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
