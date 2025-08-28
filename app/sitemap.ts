/**
 * app/sitemap.ts
 *
 * Dynamic sitemap for an enterprise internal app.
 * - Works with internal search crawlers (not focused on public SEO)
 * - Chunking support for large apps (generateSitemaps + id)
 * - Clear extension points to plug in your data sources
 *
 * How to use:
 * 1) Set NEXT_PUBLIC_SITE_URL in env (no trailing slash recommended).
 * 2) Replace getContentFromDataSource() with your DB/CMS/API.
 * 3) Tune priorities/changeFrequency by content type.
 * 4) If you have >50k URLs, keep chunking. Otherwise, return all routes as one list.
 */

import type { MetadataRoute } from 'next';

// Normalize BASE_URL to avoid double slashes in final URLs
const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

// Adjust to your scale; spec limit is 50,000 URLs per file. Keep some margin for safety.
const ITEMS_PER_SITEMAP = 45_000;

/**
 * Example: replace with your real data fetches.
 * Notes:
 * - Return ONLY content that is searchable and permitted for your internal index.
 * - Exclude sensitive/admin/system routes from the sitemap.
 * - Keep lastModified accurate to drive incremental/cost-efficient recrawls.
 */
async function getContentFromDataSource(): Promise<{
  posts: Array<{ slug: string; updatedAt: Date }>;
  documents: Array<{ id: string; updatedAt: Date }>;
  users: Array<{ id: string; updatedAt: Date }>;
}> {
  // TODO: Replace with DB/CMS calls and access controls (auth/role-based filtering).
  // Example:
  // const posts = await db.post.findMany({ where: { status: 'published' }, select: { slug: true, updatedAt: true }});
  // const documents = await db.document.findMany({ where: { isSearchable: true }, select: { id: true, updatedAt: true }});
  // const users = await db.user.findMany({ where: { isProfileSearchable: true }, select: { id: true, updatedAt: true }});

  return {
    posts: [],
    documents: [],
    users: [],
  };
}

/**
 * For large apps: tell Next.js how many sitemap chunks to generate.
 * - Replace `total` with a real count (sum of all searchable items).
 * - If your app is small, you can remove this function and return all URLs from the default export.
 */
/*
export async function generateSitemaps() {
  // Example: fetch a total count from DB (posts + documents + users + other content types)
  // const total = await getTotalSearchableItemCount();
  const total = 120_000; // placeholder

  const chunks = Math.ceil(total / ITEMS_PER_SITEMAP);
  return Array.from({ length: chunks }, (_, i) => ({ id: i + 1 }));
}
*/

/**
 * Generate the sitemap for a specific chunk id.
 * Next.js will call this per chunk if generateSitemaps() is exported.
 */
export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // High-value static routes for your internal app (tune as needed)
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/dashboard`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE_URL}/search`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
  ];

  // Fetch dynamic content
  const { posts, documents, users } = await getContentFromDataSource();

  // Posts/articles (example)
  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BASE_URL}/posts/${p.slug}`,
    lastModified: p.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Documents (example)
  const documentRoutes: MetadataRoute.Sitemap = documents.map((d) => ({
    url: `${BASE_URL}/documents/${d.id}`,
    lastModified: d.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // User profiles (only if they’re meant to be searchable)
  const userRoutes: MetadataRoute.Sitemap = users.map((u) => ({
    url: `${BASE_URL}/users/${u.id}`,
    lastModified: u.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  // Combine all
  const allRoutes = [...staticRoutes, ...postRoutes, ...documentRoutes, ...userRoutes];

  // Chunk the result for this id
  const start = (id - 1) * ITEMS_PER_SITEMAP;
  const end = start + ITEMS_PER_SITEMAP;
  const chunk = allRoutes.slice(start, end);

  // If you don’t need chunking: simply `return allRoutes;`
  return chunk;
}

/**
 * Hints for internal search crawlers:
 * - changeFrequency: set based on actual update cadence; don’t mark everything as 'daily'.
 * - priority: reflect business importance to improve crawl scheduling.
 * - i18n alternates: add per locale if your internal search needs language variations.
 *   Example:
 *   alternates: { languages: { en: `${BASE_URL}/en/...`, fr: `${BASE_URL}/fr/...` } }
 *
 * Operational tips:
 * - Cache DB queries if sitemap is heavy; regenerate on schedule or via webhooks.
 * - Only include URLs your search engine should index (no admin, no private ops).
 */
