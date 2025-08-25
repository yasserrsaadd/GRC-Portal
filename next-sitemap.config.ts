import type { IConfig } from 'next-sitemap';

const config: IConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  generateRobotsTxt: true,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: ['/admin/*'],
  // alternateRefs: [{ href: 'https://yourdomain.com/fr', hreflang: 'fr' }],
  // Optional for large sites (auto-split):
  // sitemapSize: 45000,
};

export default config;
