import type { IConfig } from 'next-sitemap';

// Prefer NEXT_PUBLIC_SITE_URL; fallback to default
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://locasslhost:3000').replace(/\/$/, '');

const config: IConfig = {
  siteUrl,
  generateRobotsTxt: true,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: ['/admin/*'],
};

// Important: emit CommonJS export so next-sitemap sees it
module.exports = config;
