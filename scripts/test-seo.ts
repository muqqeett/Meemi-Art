/**
 * SEO phase 1 harness. No database, no network, no browser.
 *
 *   - fake-bold letters become plain text, nothing else is rewritten
 *   - a blank description falls through to the next candidate
 *   - a trailing brand is stripped from a product name, a hyphenated name is not
 *   - merged and removed pages are redirected, and never appear in the sitemap
 *   - Etsy and Pinterest links render only for valid https URLs on those hosts
 *   - source checks: the homepage has exactly one h1, the footer has no h2
 *
 * Run: npm run test:seo
 */
import { existsSync, readFileSync, statSync } from "node:fs";

import { firstText, plainText, productMetaDescription, stripBrandSuffix, truncate } from "../src/lib/seo/text";
import { MERGED_PAGES, REMOVED_PATHS, isMergedAway, removedPageDestination } from "../src/lib/seo/redirects";
import { marketplaceProfiles } from "../src/lib/social";
import { parseInline, placeholdersIn } from "../src/lib/seo/inline";
import { guideJsonLd } from "../src/lib/seo/guide-schema";
import {
  CROCHET_TOP_GUIDES,
  CROCHET_TOP_PAGES,
  draftPaths,
  livePages,
  openPlaceholders,
  pageStrings as pageStringsOf,
} from "../src/lib/content/crochet-top-guides";
import { crochetTopMetadata } from "../src/lib/content/crochet-top-seo";
import { RESOURCES } from "../src/lib/content/resources";

let passed = 0;
let failed = 0;

function check(name: string, condition: boolean, detail = "") {
  if (condition) {
    passed += 1;
    console.log(`  ok   ${name}`);
  } else {
    failed += 1;
    console.log(`  FAIL ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

const bold = (text: string) =>
  Array.from(text)
    .map((c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d5d4 + code - 65);
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d5ee + code - 97);
      return c;
    })
    .join("");

console.log("plainText");
check("fake-bold becomes ASCII", plainText(bold("Easy Dog Coat")) === "Easy Dog Coat", plainText(bold("Easy Dog Coat")));
check("ordinary text is untouched", plainText("Half-double crochet, 5 mm hook") === "Half-double crochet, 5 mm hook");
check("other compatibility characters survive", plainText("Size ½ and x²") === "Size ½ and x²");
check("emoji survive", plainText("Warm 🧶 yarn") === "Warm 🧶 yarn");
check("line breaks collapse to one space", plainText("one\n\n  two\tthree") === "one two three");
check("null and empty give empty", plainText(null) === "" && plainText(undefined) === "" && plainText("") === "");

console.log("truncate");
check("short text is unchanged", truncate("abc", 10) === "abc");
check("cut at the limit", truncate("abcdef", 3) === "abc");
const emoji = "🧶".repeat(5);
check("never splits an emoji", truncate(emoji, 3) === "🧶🧶🧶");

console.log("productMetaDescription / firstText");
check(
  "blank seoDescription falls through",
  productMetaDescription({ seoDescription: "   ", shortDescription: "Short.", description: "Long." }) === "Short.",
);
check(
  "empty short falls through to description",
  productMetaDescription({ seoDescription: null, shortDescription: "", description: "Long text." }) === "Long text.",
);
check("long description is cut to 155", productMetaDescription({ description: "a".repeat(400) }).length === 155);
check("firstText skips blanks", firstText("", "  ", null, "Real") === "Real");

console.log("stripBrandSuffix");
check("strips ' | Meemi Art'", stripBrandSuffix("Crochet Bundle PDF | Meemi Art") === "Crochet Bundle PDF");
check("strips repeated brand", stripBrandSuffix("Bundle | Meemi Art | Meemi Art") === "Bundle");
check("strips spaced dash", stripBrandSuffix("Bundle - Meemi Art") === "Bundle");
check("leaves a hyphenated name alone", stripBrandSuffix("No-Sew Succulent") === "No-Sew Succulent");
check("leaves a name without the brand alone", stripBrandSuffix("Crochet Dog Coat Pattern PDF") === "Crochet Dog Coat Pattern PDF");
check("never returns empty", stripBrandSuffix("| Meemi Art") !== "");

console.log("redirects");
check("two merges declared", MERGED_PAGES.length === 2);
check("magic ring tutorial is merged away", isMergedAway("/tutorials/how-to-crochet-a-magic-ring"));
check("a live page is not merged away", !isMergedAway("/blog/how-to-crochet-magic-ring"));
check(
  "no merge points at a merged page",
  MERGED_PAGES.every((page) => !isMergedAway(page.to)),
);
check("four removed pages", REMOVED_PATHS.length === 4);
check("every removed page has a destination", REMOVED_PATHS.every((p) => removedPageDestination(p) === "/shop"));
check("unknown path has none", removedPageDestination("/products/anything-else") === null);

console.log("marketplace profiles");
check("nothing configured -> nothing drawn", marketplaceProfiles({ etsy: "", pinterest: "" }).length === 0);
const both = marketplaceProfiles({ etsy: "https://www.etsy.com/shop/MeemiArt", pinterest: "https://www.pinterest.com/meemiart/" });
check("both valid -> Etsy first, then Pinterest", both.map((p) => p.id).join() === "etsy,pinterest");
check("http is rejected", marketplaceProfiles({ etsy: "http://www.etsy.com/shop/x" }).length === 0);
check("wrong host is rejected", marketplaceProfiles({ etsy: "https://example.com/shop/x" }).length === 0);
check("lookalike host is rejected", marketplaceProfiles({ etsy: "https://etsy.com.evil.test/x" }).length === 0);
check("javascript: is rejected", marketplaceProfiles({ pinterest: "javascript:alert(1)" }).length === 0);
check("regional Pinterest host is accepted", marketplaceProfiles({ pinterest: "https://uk.pinterest.com/meemiart/" }).length === 1 || marketplaceProfiles({ pinterest: "https://www.pinterest.co.uk/meemiart/" }).length === 1);

console.log("profile links");
const live = marketplaceProfiles();
check("Etsy and Pinterest are switched on, Etsy first", live.map((p) => p.id).join() === "etsy,pinterest", live.map((p) => p.id).join());
check("they point at the shop and the profile", live[0]?.href === "https://www.etsy.com/shop/MeemiArt" && live[1]?.href === "https://www.pinterest.com/MeemiArt/");
const contactSrc = readFileSync("src/app/(storefront)/contact/page.tsx", "utf8");
check("the contact description carries the reply time", contactSrc.includes("We reply within 2 working days.") && !contactSrc.includes("[Add reply time"));

console.log("inline parser");
check("plain text is one token", parseInline("hello").length === 1);
check("a link is a link", parseInline("see [guide](/x) now").some((t) => t.kind === "link" && t.href === "/x"));
check("a bare bracket is a placeholder", placeholdersIn("fits [PLACEHOLDER] inches").length === 1);
check(
  "brackets with parentheses inside stay one placeholder",
  placeholdersIn("[PLACEHOLDER: 4 inch (10 cm) square]. Done").length === 1,
);
check("an unclosed bracket is plain text", placeholdersIn("a [ b").length === 0);
check("two placeholders in one line", placeholdersIn("[A] and [B]").length === 2);

console.log("crochet top pages");
check("eight pages", CROCHET_TOP_PAGES.length === 8);
check("approval order starts with the main page, then the hub", CROCHET_TOP_PAGES[0].path === "/resources/crochet-top-pattern" && CROCHET_TOP_PAGES[1].path === "/c/crochet-tops");
const liveNow = CROCHET_TOP_PAGES.filter((p) => p.status === "live").map((p) => p.path);
check("only the approved page is live", liveNow.join() === "/resources/crochet-tank-vs-crop-vs-halter-top", liveNow.join());
check("the approved page has today's date", CROCHET_TOP_PAGES.find((p) => p.status === "live")?.updated === "2026-12-03");
check(
  "every draft is noindex and nofollow",
  CROCHET_TOP_PAGES.filter((p) => p.status === "draft").every((p) => {
    const robots = crochetTopMetadata(p).robots as { index?: boolean; follow?: boolean } | undefined;
    return robots?.index === false && robots?.follow === false;
  }),
);
check("a live page would be indexable", (() => {
  const live = { ...CROCHET_TOP_PAGES[0], status: "live" as const };
  return crochetTopMetadata(live).robots === undefined;
})());
check("no page is in the learn registry", CROCHET_TOP_PAGES.every((p) => !RESOURCES.some((r) => p.path.endsWith(r.slug))));
check(
  "a live page holds only placeholders the owner approved",
  CROCHET_TOP_PAGES.every(
    (p) => p.status !== "live" || openPlaceholders(p).every((text) => (p.approvedPlaceholders ?? []).includes(text)),
  ),
  CROCHET_TOP_PAGES.filter((p) => p.status === "live").flatMap((p) => openPlaceholders(p)).join(),
);
check("a draft page approves no placeholders", CROCHET_TOP_PAGES.every((p) => p.status === "live" || !p.approvedPlaceholders?.length));
check("the live page is in the sitemap list, drafts are not", livePages().length === 1 && !draftPaths().has(livePages()[0].path) && draftPaths().size === 7);
const tankLd = guideJsonLd(CROCHET_TOP_GUIDES.find((g) => g.slug === "crochet-tank-vs-crop-vs-halter-top")!);
check("the live page carries its date in Article data", tankLd.article.dateModified === "2026-12-03");
const tankAuthor = (tankLd.article as { author?: { "@type": string; name: string; worksFor: { name: string } } }).author;
check(
  "the live page's Article author is a Person, Mina Hart, working for Meemi Art",
  tankAuthor?.["@type"] === "Person" && tankAuthor.name === "Mina Hart" && tankAuthor.worksFor.name === "Meemi Art",
);
check("no page still shows a designer-name placeholder", CROCHET_TOP_PAGES.every((p) => !pageStringsOf(p).some((t) => t.includes("[Designer name]") || t.includes("[YOUR NAME]"))));
check("a live page must have an updated date", CROCHET_TOP_PAGES.every((p) => p.status !== "live" || Boolean(p.updated)));
check("titles end in the brand", CROCHET_TOP_PAGES.every((p) => p.seoTitle.endsWith("| Meemi Art")));
const plus = CROCHET_TOP_GUIDES.find((g) => g.slug === "plus-size-crochet-top-guide")!;
const plusLd = guideJsonLd(plus);
check("FAQ schema holds back answers with a placeholder", plusLd.faq?.mainEntity.length === 1, String(plusLd.faq?.mainEntity.length));
check("every guide names Mina Hart as author", CROCHET_TOP_GUIDES.every((g) => g.authorName === "Mina Hart" && g.byline.startsWith("By Mina Hart, Meemi Art designer.")));
check("Article has no dateModified until the page has a date", !("dateModified" in plusLd.article));
const dated = guideJsonLd({ ...plus, updated: "2026-12-03" });
check("with a date and author they appear", dated.article.dateModified === "2026-12-03" && "author" in dated.article);
const fit = CROCHET_TOP_GUIDES.find((g) => g.slug === "fix-crochet-top-fit")!;
check("a page with no complete FAQ emits no FAQ schema", guideJsonLd({ ...fit, faq: [{ q: "Q?", a: "[PLACEHOLDER]" }] }).faq === null);

console.log("crochet top images");
type Img = { file: string; width: number; height: number; alt?: string };

/** Width and height from a PNG or WebP header, without decoding the image. */
function imageSize(buf: Buffer): { width: number; height: number } {
  if (buf.toString("ascii", 1, 4) === "PNG") return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  const kind = buf.toString("ascii", 12, 16);
  if (kind === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  if (kind === "VP8L") {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return {
    width: 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16)),
    height: 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16)),
  };
}
const images: Img[] = [];
for (const p of CROCHET_TOP_PAGES) {
  images.push({ file: p.cover.file, width: 1200, height: 630 });
  if (p.kind !== "guide") continue;
  const blocks = [...(p.intro ?? []), ...p.sections.flatMap((s) => s.blocks)];
  for (const b of blocks) {
    if (b.type === "images") images.push(...b.items);
    if (b.type === "steps") images.push(...b.items.flatMap((i) => i.images ?? []));
  }
}
const dir = "public/learn/crochet-tops/";
check("every referenced image exists", images.every((i) => existsSync(dir + i.file)), images.filter((i) => !existsSync(dir + i.file)).map((i) => i.file).join());
check(
  "declared width and height match the image file",
  images.every((i) => {
    if (!existsSync(dir + i.file)) return false;
    const size = imageSize(readFileSync(dir + i.file));
    return size.width === i.width && size.height === i.height;
  }),
  images
    .filter((i) => existsSync(dir + i.file))
    .filter((i) => {
      const size = imageSize(readFileSync(dir + i.file));
      return size.width !== i.width || size.height !== i.height;
    })
    .map((i) => i.file)
    .join(),
);
check("every book diagram has alt text", images.filter((i) => i.file.startsWith("book/")).every((i) => (i.alt ?? "").trim().length > 0));
check("the book cover card is not published yet", !existsSync(dir + "book/book-cover-crochet-for-beginners.webp"));
check("every image is under 200 KB", images.every((i) => statSync(dir + i.file).size < 200 * 1024));
check("covers are decorative on the page and described for sharing", CROCHET_TOP_PAGES.every((p) => p.cover.alt.length > 0));
check("the corrected yarn weight chart is published", existsSync(dir + "yarn-weight-chart.png") && statSync(dir + "yarn-weight-chart.png").size < 200 * 1024);
const yarnPage = readFileSync("src/app/(storefront)/resources/yarn-weights/page.tsx", "utf8");
check("the yarn page carries the chart and its gauge column", yarnPage.includes("yarn-weight-chart.png") && yarnPage.includes("crochetGauge"));

console.log("source checks");
const hero = readFileSync("src/components/home/plum/plum-hero.tsx", "utf8");
const guidePage = readFileSync("src/components/content/crochet-top-guide.tsx", "utf8");
check("the Get-the-PDF section needs a configured link", guidePage.includes("guide.pdfCta && siteConfig.crochetTopPdfUrl"));
check("no placeholder text stands in for the PDF button", !guidePage.includes("link to come"));
const configSrc = readFileSync("src/lib/config.ts", "utf8");
check("the PDF link is empty until the listing exists", configSrc.includes('crochetTopPdfUrl: ""'));
check("hero has exactly one h1", (hero.match(/<h1(?![0-9])/g) ?? []).length === 1);
check("hero h1 is the specified text", /Easy crochet patterns for beginners\s*<\/h1>/.test(hero));
const footer = readFileSync("src/components/layout/plum/plum-footer.tsx", "utf8");
check("footer has no h2", !/<h2(?![0-9])/.test(footer));
const sitemap = readFileSync("src/app/sitemap.ts", "utf8");
check("sitemap is rendered per request", sitemap.includes('dynamic = "force-dynamic"'));
const sitemapLive = sitemap.includes("livePages()");
check("the sitemap lists only approved crochet-top pages", sitemapLive && !sitemap.includes("crochet-top-pattern"));
const config = readFileSync("next.config.ts", "utf8");
check("merges are wired into next.config", config.includes("MERGED_PAGES"));

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
