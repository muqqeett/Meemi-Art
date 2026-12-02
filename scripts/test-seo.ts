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
import { readFileSync } from "node:fs";

import { firstText, plainText, productMetaDescription, stripBrandSuffix, truncate } from "../src/lib/seo/text";
import { MERGED_PAGES, REMOVED_PATHS, isMergedAway, removedPageDestination } from "../src/lib/seo/redirects";
import { marketplaceProfiles } from "../src/lib/social";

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

console.log("source checks");
const hero = readFileSync("src/components/home/plum/plum-hero.tsx", "utf8");
check("hero has exactly one h1", (hero.match(/<h1(?![0-9])/g) ?? []).length === 1);
check("hero h1 is the specified text", /Easy crochet patterns for beginners\s*<\/h1>/.test(hero));
const footer = readFileSync("src/components/layout/plum/plum-footer.tsx", "utf8");
check("footer has no h2", !/<h2(?![0-9])/.test(footer));
const sitemap = readFileSync("src/app/sitemap.ts", "utf8");
check("sitemap is rendered per request", sitemap.includes('dynamic = "force-dynamic"'));
const config = readFileSync("next.config.ts", "utf8");
check("merges are wired into next.config", config.includes("MERGED_PAGES"));

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
