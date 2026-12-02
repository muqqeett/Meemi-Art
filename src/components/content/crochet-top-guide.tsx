import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { EtsyPdfLink } from "@/components/content/etsy-pdf-link";
import { LearnPage, LearnProse, LearnSection } from "@/components/content/learn-page";
import { ReferenceTable } from "@/components/content/reference-table";
import { siteConfig } from "@/lib/config";
import {
  IMAGE_DIR,
  PATTERN_PATH,
  draftPaths,
  type CrochetTopGuide,
  type CrochetTopHub,
  type GuideBlock,
  type GuideImage,
} from "@/lib/content/crochet-top-guides";
import { safeJsonLd } from "@/lib/json-ld";
import { guideJsonLd } from "@/lib/seo/guide-schema";
import { parseInline } from "@/lib/seo/inline";

/**
 * Renders the owner's draft text, with its two kinds of bracket made visible.
 *
 * A `[label](/path)` is a link. Any other `[bracket]` is a placeholder and is
 * drawn highlighted, exactly as written, so nobody mistakes an unfilled value
 * for finished copy.
 */
function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((token, index) => {
        if (token.kind === "text") return token.text;
        if (token.kind === "placeholder") {
          return (
            <mark
              key={index}
              className="rounded-sm bg-amber-100 px-1 font-medium text-amber-950 dark:bg-amber-900/40 dark:text-amber-100"
            >
              {token.text}
            </mark>
          );
        }
        // A link to a page that is not live yet is shown as plain words, so a
        // visitor is never sent to an unfinished draft.
        if (draftPaths().has(token.href)) return token.label;
        const external = token.href.startsWith("http");
        return external ? (
          <a
            key={index}
            href={token.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-plum-500 underline underline-offset-4"
          >
            {token.label}
          </a>
        ) : (
          <Link key={index} href={token.href} className="text-plum-500 underline underline-offset-4">
            {token.label}
          </Link>
        );
      })}
    </>
  );
}

/**
 * A picture from the owner's asset set. Width and height are always set, so
 * the page does not shift as it loads. An empty `alt` marks it decorative (or,
 * for now, a placeholder awaiting the real photo under the same file name).
 */
function Picture({ image, className }: { image: GuideImage; className?: string }) {
  return (
    <Image
      src={`${IMAGE_DIR}/${image.file}`}
      width={image.width}
      height={image.height}
      alt={image.alt}
      sizes="(min-width: 1024px) 480px, 90vw"
      className={className ?? "h-auto w-full rounded-[16px] border border-pl-line"}
    />
  );
}

function Cover({ file }: { file: string }) {
  return (
    <Image
      src={`${IMAGE_DIR}/${file}`}
      width={1200}
      height={630}
      alt=""
      priority
      sizes="(min-width: 1064px) 1000px, 100vw"
      className="h-auto w-full rounded-[20px] border border-pl-line"
    />
  );
}

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul className="list-disc space-y-2 pl-5">
          {block.items.map((item, index) => (
            <li key={index}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-decimal space-y-2 pl-5">
          {block.items.map((item, index) => (
            <li key={index}>
              <Inline text={item} />
            </li>
          ))}
        </ol>
      );
    case "photo":
      return (
        <p className="rounded-[16px] border border-dashed border-pl-line-strong bg-pl-subtle p-5 text-sm">
          <Inline text={block.note} />
        </p>
      );
    case "images":
      return (
        <div
          className={`grid grid-cols-1 gap-4 ${block.items.length >= 3 ? "sm:grid-cols-3" : block.items.length === 2 ? "sm:grid-cols-2" : "max-w-xl"}`}
        >
          {block.items.map((image) => (
            <Picture key={image.file} image={image} />
          ))}
        </div>
      );
    case "steps":
      return (
        <ol className="list-decimal space-y-6 pl-5">
          {block.items.map((item, index) => (
            <li key={index}>
              <Inline text={item.text} />
              {item.images && (
                <div className="mt-3 grid max-w-2xl gap-4 sm:grid-cols-2">
                  {item.images.map((image) => (
                    <Picture key={image.file} image={image} />
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <ReferenceTable caption={block.caption} columns={block.columns.map((label) => ({ label }))}>
          {block.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-pl-line">
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`py-2.5 pr-4 ${cellIndex === 0 ? "font-medium text-foreground" : "text-body"}`}
                >
                  <Inline text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </ReferenceTable>
      );
  }
}

const Blocks = ({ blocks }: { blocks: GuideBlock[] }): ReactNode =>
  blocks.map((block, index) => <Block key={index} block={block} />);

/** "2026-12-03" as "December 3, 2026". Read as UTC so the day never shifts. */
function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00.000Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function CrochetTopGuidePage({ guide }: { guide: CrochetTopGuide }) {
  const { article, faq } = guideJsonLd(guide);
  // Related links to pages that are still drafts are left out until they are live.
  const related = guide.related.filter((link) => !draftPaths().has(link.href));
  const contents = [
    ...guide.sections.map((section) => section.title),
    ...(guide.faq ? [guide.faqHeading ?? "FAQ"] : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(article) }} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faq) }} />}

      <LearnPage
        eyebrow={guide.eyebrow}
        title={guide.h1}
        intro={<Inline text={guide.answer} />}
        crumbs={[{ label: "Learn", href: "/learn" }, { label: guide.h1 }]}
        contents={contents}
      >
        <Cover file={guide.cover.file} />

        <div className="text-sm leading-[22px] text-pl-muted">
          <p>
            <Inline text={guide.byline} />
          </p>
          <p className="mt-1">
            Last updated:{" "}
            {guide.updated ? (
              <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
            ) : (
              <mark className="rounded-sm bg-amber-100 px-1 font-medium text-amber-950 dark:bg-amber-900/40 dark:text-amber-100">
                [DATE]
              </mark>
            )}
          </p>
          {guide.linkToPatternAtTop && !draftPaths().has(PATTERN_PATH) && (
            <p className="mt-3">
              Want the free pattern?{" "}
              <Link href={PATTERN_PATH} className="text-plum-500 underline underline-offset-4">
                Easy crochet top pattern (free)
              </Link>
            </p>
          )}
        </div>

        {guide.intro && (
          <div className="space-y-4">
            <Blocks blocks={guide.intro} />
          </div>
        )}

        {guide.sections.map((section) => (
          <LearnSection key={section.title} title={section.title}>
            <LearnProse>
              <Blocks blocks={section.blocks} />
            </LearnProse>
          </LearnSection>
        ))}

        {guide.faq && (
          <LearnSection title={guide.faqHeading ?? "FAQ"}>
            <dl className="divide-y divide-pl-line border-t border-pl-line">
              {guide.faq.map((item) => (
                <div key={item.q} className="py-4">
                  <dt className="text-base leading-[22px] font-bold">
                    <Inline text={item.q} />
                  </dt>
                  <dd className="pl-body mt-2 max-w-2xl text-pl-muted">
                    <Inline text={item.a} />
                  </dd>
                </div>
              ))}
            </dl>
          </LearnSection>
        )}

        {guide.pdfCta && (
          <LearnSection title={guide.pdfCta.heading}>
            <LearnProse>
              <p>{guide.pdfCta.text}</p>
            </LearnProse>
            {siteConfig.crochetTopPdfUrl ? (
              <EtsyPdfLink href={siteConfig.crochetTopPdfUrl} label="Get the PDF on Etsy" />
            ) : (
              <p className="text-sm">
                <mark className="rounded-sm bg-amber-100 px-1 font-medium text-amber-950 dark:bg-amber-900/40 dark:text-amber-100">
                  [Get the PDF on Etsy: link to come]
                </mark>
              </p>
            )}
          </LearnSection>
        )}

        {guide.sources && (
          <LearnSection title="Sources">
            <ul className="pl-body list-disc space-y-2 pl-5 text-pl-muted">
              {guide.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-plum-500 underline underline-offset-4"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </LearnSection>
        )}

        {related.length > 0 && (
        <LearnSection title="Related">
          <ul className="pl-body list-disc space-y-2 pl-5 text-pl-muted">
            {related.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-plum-500 underline underline-offset-4">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </LearnSection>
        )}
      </LearnPage>
    </>
  );
}

export function CrochetTopHubPage({ hub }: { hub: CrochetTopHub }) {
  return (
    <LearnPage
      eyebrow="Free patterns"
      title={hub.h1}
      intro={<Inline text={hub.intro} />}
      crumbs={[{ label: hub.h1 }]}
      contents={hub.sections.map((section) => section.title)}
    >
      <Cover file={hub.cover.file} />
      {hub.sections.map((section) => (
        <LearnSection key={section.title} title={section.title}>
          <ul className="pl-body list-disc space-y-2 pl-5 text-pl-muted">
            {section.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-plum-500 underline underline-offset-4">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </LearnSection>
      ))}
    </LearnPage>
  );
}
