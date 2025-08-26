# Internal Search Sitemap & SEO Guide (Enterprise)

This guide defines how we build pages and maintain sitemaps/robots to optimize our internal global search (not public SEO). We focus on accurate URL discovery, update cadence, and content relevance for a large enterprise app.

> Note: Our app is private. Robots.txt is not access control—enforce auth and network policies separately.

****

## Goals and Principles

- Provide a reliable “source of truth” for discoverable URLs via XML sitemaps [[7]].
- Keep sitemaps current, complete, and segmented for scale (sitemap index, chunking) [[9]] [[10]] [[22]] [[23]].
- Ensure pages have structured content and metadata so internal search ranks them well [[2]] [[3]].
- Improve findability with internal linking and zero orphan pages [[4]] [[5]].

****

## Project Standard

We maintain sitemaps using next-sitemap (post-build) and publish robots.txt that allows only our internal crawler.

- Sitemap generation: automated in CI after build; produces `/public/sitemap*.xml` and `/public/robots.txt` [[72]] [[73]].
- robots.txt: references our sitemap location for fast discovery [[77]] [[78]].
- For very dynamic sections, supplement with dynamic sitemap routes or scheduled regeneration [[72]] [[73]].

If your feature adds new navigable pages, you must ensure they are included or explicitly excluded per rules below.

****

## When to Include vs. Exclude URLs

Include when:

- The page is user-facing, non-sensitive, and relevant to internal search.
- The URL is stable and has meaningful content/metadata.

Exclude when:

- The page is admin/private/system-only, draft, or behind feature flags.
- Duplicates or thin/utility pages (login, callbacks) that add noise.

Mechanisms:

- Exclude via next-sitemap config patterns (e.g., `/admin/*`) or conditional transforms [[75]].
- For page-level no-index needs, ensure it does not enter the sitemap at all [[76]].

****

## Author Checklist for New/Updated Pages

As you build pages, follow this to keep internal search quality high:

Content and metadata

- Unique page title and H1; avoid duplicates across routes [[2]].
- Clear meta description (server-rendered where possible) [[3]].
- Add structured headings (H2/H3) and scannable sections [[2]].
- Rich metadata (tags/categories) where applicable to improve filtering [[3]].

Information architecture

- Ensure at least one internal link points to the page; avoid orphan pages [[5]].
- Use descriptive anchor text for internal links [[6]].
- Add breadcrumbs where relevant for hierarchy clarity [[2]].

Sitemap signals

- Ensure the page’s last modified timestamp is available in your data model; it powers incremental re-crawls [[7]].
- Set realistic update cadence per content type (e.g., weekly for posts, monthly for docs) [[7]].
- Assign relative priority to reflect business importance (higher for dashboards/search hubs) [[7]].

Governance and safety

- Confirm sensitive/admin pages are excluded (patterns or rules) [[75]].
- Verify the page is reachable by authenticated users who should see it (robots is not security).

****

## Generating Sitemaps

Static generation with next-sitemap (recommended)

- next-sitemap config defines `siteUrl`, `exclude`, and optional `transform`/`additionalPaths` for dynamic entries [[70]].
- Generate post-build to ensure all static routes are captured; schedule regeneration for frequently updated content [[72]] [[73]].

Example (JS/TS concept):

```js
// next-sitemap.config.(cjs|js|ts)
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://internal.example.com',
  generateRobotsTxt: true,
  exclude: ['/admin/*', '/internal/*'],
  // Optional: set lastmod based on your data
  transform: async (config, path) => {
    const lastmod = new Date().toISOString(); // replace with real updatedAt
    return {
      loc: path,
      changefreq: 'weekly',
      priority: 0.7,
      lastmod,
    };
  },
};
```

- Reference the sitemap in robots.txt for discovery [[77]] [[78]].

Dynamic sitemaps (for very large or frequently changing content)

- Split into multiple sitemaps and serve a sitemap index (≤ 50,000 URLs or 50MB per sitemap) [[9]] [[10]] [[22]] [[23]].
- Use type-based partitioning (e.g., posts, documents, profiles) to simplify scaling [[22]] [[23]].

****

## Scaling Guidelines

- Chunk large sitemaps and serve a sitemap index; keep each file under the standard limits (50,000 URLs or 50MB uncompressed) [[9]] [[10]] [[22]].
- Partition by content type or date ranges to speed incremental recrawls [[22]] [[23]].
- Keep lastmod accurate to prioritize re-crawl cost-effectively [[7]].

****

## robots.txt for Internal Crawlers

- Allow your internal crawler and disallow others to reduce noise.
- Always include `Sitemap: <URL>` so crawlers discover URLs efficiently [[77]] [[78]].

Example:

```txt
User-agent: YourCompanyBot
Allow: /
Crawl-delay: 1

User-agent: *
Disallow: /

Sitemap: https://internal.example.com/sitemap.xml
```

> Reminder: robots.txt is public and advisory; it does not secure private routes. Use auth and network controls.

****

## Analytics, QA, and Continuous Improvement

- Track search queries and zero-result searches to find content gaps; create or improve docs/pages accordingly [[13]] [[15]].
- Monitor click-through and post-search paths to refine content and ranking signals [[16]].
- Periodically audit for orphan pages and missing/incorrect lastmod values [[5]] [[7]].
- Validate sitemap XML and test robots directives regularly; fix broken links in docs and app [[72]] [[77]].

****

## Contributor Workflow

When adding new sections/routes:

1. Decide include vs. exclude and add rules if needed [[75]].
2. Ensure the content has proper metadata, headings, and internal links [[2]] [[3]] [[4]].
3. Ensure last modified is tracked in data and surfaced to sitemap generation [[7]].
4. Run the sitemap generation locally or in CI; verify new URLs appear as expected [[72]] [[73]].
5. Validate robots.txt references the sitemap and your crawler’s user-agent is allowed [[77]] [[78]].

> Key takeaway: Keep sitemaps accurate and segmented, metadata rich and consistent, and internal links healthy. Measure search behavior and iterate. This is how internal enterprise search stays fast, relevant, and trustworthy [[2]] [[3]] [[7]] [[22]] [[13]].
