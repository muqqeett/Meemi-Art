import type { Metadata } from "next";

import { learnMetadata } from "@/lib/content/seo";
import { siteConfig } from "@/lib/config";
import { IMAGE_DIR, type CrochetTopGuide, type CrochetTopHub } from "@/lib/content/crochet-top-guides";

/**
 * Metadata for a crochet-top page.
 *
 * A `draft` page is `noindex, nofollow` — it can be opened by anyone with the
 * address and is invisible to search. Setting the page's `status` to `live`
 * flips it to indexable, and that one field is the only thing that does.
 */
export function crochetTopMetadata(page: CrochetTopGuide | CrochetTopHub): Metadata {
  const metadata = learnMetadata({
    title: { absolute: page.seoTitle },
    description: page.metaDescription,
    path: page.path,
    // The cover is also the share image (og:image and twitter:image).
    image: { url: `${siteConfig.url}${IMAGE_DIR}/${page.cover.file}`, alt: page.cover.alt },
    type: page.kind === "guide" ? "article" : "website",
    ...(page.updated && page.kind === "guide" ? { modifiedTime: page.updated } : {}),
  });

  return page.status === "live"
    ? metadata
    : { ...metadata, robots: { index: false, follow: false } };
}
