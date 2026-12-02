import type { Metadata } from "next";

import { siteConfig } from "@/lib/config";

/**
 * Metadata for a public learning page.
 *
 * One helper so every article, tutorial and resource gets the same treatment:
 * a real title, a real description, a self-referencing canonical, and Open
 * Graph that restates what a page-level `openGraph` would otherwise drop from
 * the root layout.
 *
 * Nothing here invents a description. A page that cannot describe itself in a
 * sentence has a content problem, not a metadata problem.
 */
export function learnMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  publishedTime,
  modifiedTime,
  canonicalOverride,
}: {
  /**
   * A plain string is passed through the root layout's `%s | Meemi Art`
   * template, which appends the brand. `{ absolute }` is used exactly as
   * written, for a title that already ends in it — the form SEO copy is
   * usually supplied in, and the one that would otherwise read
   * "… | Meemi Art | Meemi Art".
   */
  title: string | { absolute: string };
  description: string;
  /** Site-relative, e.g. "/resources/hook-sizes". */
  path: string;
  type?: "website" | "article";
  image?: { url: string; alt: string } | null;
  publishedTime?: string;
  modifiedTime?: string;
  /** Set only where the page is a secondary copy of something else. */
  canonicalOverride?: string | null;
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  // Open Graph and Twitter take a plain string, so the absolute form is
  // unwrapped for them. They are not run through the template either way.
  const shareTitle = typeof title === "string" ? title : title.absolute;
  const images = image ? [{ url: image.url, alt: image.alt }] : [{ url: siteConfig.ogImage, alt: siteConfig.name }];

  return {
    title,
    description,
    alternates: { canonical: canonicalOverride ?? path },
    openGraph: {
      type,
      siteName: siteConfig.name,
      locale: "en_US",
      title: shareTitle,
      description,
      url: canonicalOverride ?? url,
      images,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: images.map((entry) => entry.url),
    },
  };
}
