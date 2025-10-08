/**
 * app/robots.ts
 *
 * Robots configuration tailored for internal/enterprise apps.
 * Defaults:
 * - Allow only your internal crawler (via env var)
 * - Disallow all other crawlers
 * - Exposes the sitemap to guide your internal crawler
 *
 * IMPORTANT: robots.txt is not access control. Use proper auth/network controls.
 */

import type { MetadataRoute } from 'next';

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
const INTERNAL_CRAWLER_USER_AGENT = process.env.NEXT_INTERNAL_CRAWLER_USER_AGENT ?? 'InternalSearchBot';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // 1) Your internal search crawler is allowed everywhere (tune crawlDelay if needed)
      { userAgent: INTERNAL_CRAWLER_USER_AGENT, allow: '/', crawlDelay: 1 },

      // 2) Everyone else is blocked (covers Googlebot, Bingbot, etc.)
      { userAgent: '*', disallow: '/' },
    ],
    // Your crawler can use this to discover URLs efficiently
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}

/**
 * Other common scenarios (pick one and adapt if needed):
 *
 * A) Completely private app (no crawlers at all):
 * {
 *   rules: [{ userAgent: '*', disallow: '/' }],
 *   sitemap: `${BASE_URL}/sitemap.xml`,
 * }
 *
 * B) Selective blocking (block sensitive areas only):
 * {
 *   rules: [{
 *     userAgent: '*',
 *     allow: '/',
 *     disallow: ['/admin/', '/internal/', '/private/', '/api/'],
 *   }],
 *   sitemap: `${BASE_URL}/sitemap.xml`,
 * }
 *
 * C) Multiple internal crawlers:
 * {
 *   rules: [
 *     { userAgent: ['InternalSearchBot', 'CompanyIndexer'], allow: '/', crawlDelay: 2 },
 *     { userAgent: '*', disallow: '/' },
 *   ],
 *   sitemap: `${BASE_URL}/sitemap.xml`,
 * }
 *
 * D) Rate limiting heavy crawlers:
 * {
 *   rules: [
 *     { userAgent: 'InternalSearchBot', allow: '/', crawlDelay: 3 },
 *     { userAgent: '*', disallow: '/' },
 *   ],
 * }
 *
 * Notes:
 * - Don’t list sensitive URLs here; robots.txt is public. Protect sensitive routes with auth/network restrictions.
 * - Keep the INTERNAL_CRAWLER_USER_AGENT explicit and documented for your team.
 */
