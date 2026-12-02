import type { MetadataRoute } from "next";

import { getIndexableProductSlugs } from "@/lib/queries/products";
import { getCategorySitemapPaths } from "@/lib/queries/categories";
import { siteConfig } from "@/lib/config";
import { LAST_UPDATED as LEGAL_UPDATED, PRIVACY_LAST_UPDATED } from "@/lib/legal";
import { RESOURCES, resourcePath } from "@/lib/content/resources";
import { livePages } from "@/lib/content/crochet-top-guides";
import { isMergedAway } from "@/lib/seo/redirects";
import { getPublishedArticleSlugs, getTopicSlugs } from "@/lib/queries/articles";
import { getPublishedTutorialSlugs } from "@/lib/queries/tutorials";

/**
 * Only publicly indexable routes belong here.
 *
 * Account, cart, checkout, order, auth and admin pages are all `noindex` and
 * omitted. So are faceted URLs — filter and sort combinations canonicalise back
 * to the clean category page, so listing them would work against that. A URL
 * that redirects is omitted too (see `isMergedAway`): a sitemap is a list of
 * addresses you want indexed, and a redirect is by definition not one.
 */

/**
 * Rendered on every request, not cached.
 *
 * This was `revalidate = 3600`, which should have kept the sitemap within an
 * hour of the catalogue. On production it did not: the file being served on
 * 2 December 2026 was the build-time snapshot from the last deploy on 21
 * October. It listed two products and two categories that had since been
 * removed (all four return 404) and left out two live products. The same code
 * refreshes correctly under `next start`, so the fault is specific to how the
 * hosted cache revalidates this route — and a stale sitemap fails silently,
 * which is the worst way to fail. Rendering per request cannot go stale, and a
 * database error becomes a visible 500 rather than months of quiet drift.
 *
 * The cost is five small queries whenever a crawler asks for the file, which
 * is rare.
 */
export const dynamic = "force-dynamic";

/** `2026-12-03` -> a Date at midnight UTC. */
const day = (iso: string) => new Date(`${iso}T00:00:00.000Z`);

/** The latest of several dates, ignoring any that are missing. */
function latest(...dates: (Date | undefined | null)[]): Date | undefined {
  const real = dates.filter((date): date is Date => date instanceof Date);
  return real.length ? new Date(Math.max(...real.map((date) => date.getTime()))) : undefined;
}

/**
 * When each hand-written page last changed.
 *
 * `lastmod` is only worth sending if it is true — Google discards the value
 * for any site where it has proved to be unreliable, and "now" on every
 * request is the standard way to get there. So these are real dates: the day
 * the page's copy or markup last changed.
 *
 * Pages whose content lives in the database (the shop, the blog, the tutorial
 * list) take the newest `updatedAt` of the records they list instead, below.
 * The legal pages take the date the page itself prints, so the sitemap and the
 * text can never disagree.
 *
 * Update an entry when you change that page. The ones dated 2026-12-03 are the
 * SEO pass: new title, description or heading.
 */
const PAGE_UPDATED = {
  home: day("2026-12-03"),
  learn: day("2026-12-03"),
  // Floors for the two listings, so they always carry a date even while the
  // database has nothing published. Once it does, the newest record wins.
  blog: day("2026-12-03"),
  tutorials: day("2026-12-03"),
  about: day("2026-10-21"),
  contact: day("2026-12-03"),
  faq: day("2026-09-28"),
  "beginner-guide": day("2026-09-27"),
  "hook-sizes": day("2026-12-03"),
  abbreviations: day("2026-12-03"),
  "yarn-weights": day("2026-12-03"),
} as const;

/** The printed "Last updated" text of a legal page, as a date. */
const legalDate = (printed: string) => new Date(`${printed} UTC`);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;

  const [products, categories, articles, topics, tutorials] = await Promise.all([
    getIndexableProductSlugs(),
    getCategorySitemapPaths(),
    // Published only. A draft has no URL to list: its page 404s.
    getPublishedArticleSlugs(),
    getTopicSlugs(),
    getPublishedTutorialSlugs(),
  ]);

  // Tutorials whose page was merged into another are not listed: their URL now
  // redirects.
  const liveTutorials = tutorials.filter(
    (tutorial) => !isMergedAway(`/tutorials/${tutorial.slug}`),
  );

  const newest = {
    products: latest(...products.map((product) => product.updatedAt)),
    categories: latest(...categories.map((category) => category.updatedAt)),
    articles: latest(...articles.map((article) => article.updatedAt)),
    tutorials: latest(...liveTutorials.map((tutorial) => tutorial.updatedAt)),
    topics: latest(...topics.map((topic) => topic.updatedAt)),
  };

  const resourceUpdated: Record<string, Date> = {
    "beginner-guide": PAGE_UPDATED["beginner-guide"],
    "hook-sizes": PAGE_UPDATED["hook-sizes"],
    abbreviations: PAGE_UPDATED.abbreviations,
    "yarn-weights": PAGE_UPDATED["yarn-weights"],
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: base,
      // The homepage shows the newest patterns, the categories and the guides,
      // so it changes whenever any of those do.
      lastModified: latest(
        PAGE_UPDATED.home,
        newest.products,
        newest.categories,
        newest.articles,
        newest.tutorials,
      ),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${base}/shop`,
      lastModified: latest(newest.products, newest.categories),
      changeFrequency: "daily",
      priority: 0.9,
    },
    // The learning section. Reference pages change rarely but are the
    // pages a search result should be able to land on.
    {
      url: `${base}/learn`,
      lastModified: latest(PAGE_UPDATED.learn, newest.articles, newest.tutorials),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/blog`,
      lastModified: latest(PAGE_UPDATED.blog, newest.articles, newest.topics),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/tutorials`,
      lastModified: latest(PAGE_UPDATED.tutorials, newest.tutorials),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...RESOURCES.map((resource) => ({
      url: `${base}${resourcePath(resource.slug)}`,
      lastModified: resourceUpdated[resource.slug],
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${base}/about`,
      lastModified: PAGE_UPDATED.about,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/contact`,
      lastModified: PAGE_UPDATED.contact,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}/faq`,
      lastModified: PAGE_UPDATED.faq,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    // The policy pages. Listed because a payment provider's verification check
    // looks for them, and because they are the pages a customer goes hunting
    // for after a purchase. `/shipping` and `/size-guide` are gone — they
    // described posting physical goods, and both now redirect.
    {
      url: `${base}/terms`,
      lastModified: legalDate(LEGAL_UPDATED),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/refunds`,
      lastModified: legalDate(LEGAL_UPDATED),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/privacy`,
      lastModified: legalDate(PRIVACY_LAST_UPDATED),
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  return [
    ...staticRoutes,
    // The crochet-top pages the owner has approved, one at a time. A draft page is
    // `noindex` and is left out here until its `status` is set to "live".
    ...livePages().map((page) => ({
      url: `${base}${page.path}`,
      lastModified: page.updated ? day(page.updated) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...categories.map((category) => ({
      url: `${base}${category.path}`,
      lastModified: category.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...articles.map((article) => ({
      url: `${base}/blog/${article.slug}`,
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Published tutorials only, by the same rule. The `?topic=` filters are
    // faceted URLs and are left out for the same reason the shop's are.
    ...liveTutorials.map((tutorial) => ({
      url: `${base}/tutorials/${tutorial.slug}`,
      lastModified: tutorial.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...topics.map((topic) => ({
      url: `${base}/blog/topic/${topic.slug}`,
      lastModified: topic.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...products.map((product) => ({
      url: `${base}/products/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
