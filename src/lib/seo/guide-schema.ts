import { entityIds, siteConfig } from "@/lib/config";
import type { CrochetTopGuide } from "@/lib/content/crochet-top-guides";
import { hasPlaceholder, plainInline } from "@/lib/seo/inline";

/**
 * Structured data for a crochet-top guide.
 *
 * Structured data has to describe what the page visibly says, so it is built
 * from the same fields the page renders and holds back anything still waiting
 * on the owner:
 *
 *   - FAQPage lists only the questions whose question and answer are complete.
 *     One with a `[PLACEHOLDER]` in its answer is on the page but not in the
 *     markup, so a search engine is never handed "[PLACEHOLDER: yardage]" as
 *     the answer to a question.
 *   - Article names an author only once `authorName` is set, and carries
 *     `dateModified` only once the page has a real `updated` date. The visible
 *     "Last updated" line is drawn from that same field.
 *
 * Returns the blocks to emit; BreadcrumbList comes from the breadcrumbs.
 */
export function guideJsonLd(guide: CrochetTopGuide) {
  const url = `${siteConfig.url}${guide.path}`;

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    headline: guide.h1,
    description: guide.metaDescription,
    inLanguage: "en",
    isAccessibleForFree: true,
    publisher: { "@id": entityIds.organization },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(guide.authorName
      ? {
          author: {
            "@type": "Person",
            name: guide.authorName,
            worksFor: { "@type": "Organization", "@id": entityIds.organization, name: siteConfig.name },
          },
        }
      : {}),
    ...(guide.updated ? { dateModified: guide.updated } : {}),
  };

  const complete = (guide.faq ?? []).filter((item) => !hasPlaceholder(item.q) && !hasPlaceholder(item.a));
  const faq =
    complete.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: complete.map((item) => ({
            "@type": "Question",
            name: plainInline(item.q),
            acceptedAnswer: { "@type": "Answer", text: plainInline(item.a) },
          })),
        }
      : null;

  return { article, faq };
}
