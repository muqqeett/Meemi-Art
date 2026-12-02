import { siteConfig } from "@/lib/config";

/**
 * Text clean-up for anything a search engine reads.
 *
 * Pure functions, no I/O, so the same code serves page metadata, structured
 * data and the tests.
 */

/**
 * "Mathematical Alphanumeric Symbols" — the block social-media "bold font"
 * generators paste from: 𝗞𝗲𝗲𝗽 𝘆𝗼𝘂𝗿 𝗯𝗲𝘀𝘁 𝗳𝗿𝗶𝗲𝗻𝗱.
 *
 * They are not styled letters, they are different characters that merely look
 * bold. A search engine indexes them as symbols rather than words, so a
 * description written in them matches no query, and a screen reader spells
 * them out one by one ("mathematical sans-serif bold capital K…").
 *
 * Every one of them has a compatibility decomposition back to the plain ASCII
 * letter or digit, so NFKC turns each into exactly what the author typed. The
 * match is deliberately restricted to this block: running NFKC over a whole
 * string would also rewrite unrelated characters (½, ², ligatures) that the
 * author did mean.
 */
const MATH_ALPHANUMERIC = /[\u{1D400}-\u{1D7FF}]/gu;

/**
 * Plain, single-line text.
 *
 * Fake-bold letters become the ordinary letters they imitate, and every run of
 * whitespace — including the raw line breaks a product description carries —
 * collapses to one space. A line break inside a `<meta>` description is not
 * meaningful to a search result and looks like a defect in the snippet.
 *
 * Emoji and everything else are left exactly as written.
 */
export function plainText(input: string | null | undefined): string {
  if (!input) return "";
  return input
    .replace(MATH_ALPHANUMERIC, (character) => character.normalize("NFKC"))
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Cut to at most `max` characters, counting code points rather than UTF-16
 * units.
 *
 * `String.prototype.slice` counts units, so a cut that lands inside an emoji
 * leaves half of a surrogate pair — an invalid string that renders as a
 * replacement character in a result snippet.
 */
export function truncate(text: string, max: number): string {
  const points = Array.from(text);
  return points.length <= max ? text : points.slice(0, max).join("").trim();
}

/**
 * The description a product page should carry.
 *
 * Preference order is unchanged — the admin-written SEO description, then the
 * short description, then the opening of the full description — but each is
 * cleaned, and an empty or whitespace-only one now falls through to the next.
 *
 * That last part is the real fix: the old chain used `??`, which only skips
 * `null` and `undefined`. A field saved as `""` or `"  "` is neither, so it
 * won the chain and produced an empty meta description while a perfectly good
 * fallback sat unused.
 */
export function productMetaDescription(product: {
  seoDescription?: string | null;
  shortDescription?: string | null;
  description: string;
}): string {
  return (
    plainText(product.seoDescription) ||
    plainText(product.shortDescription) ||
    truncate(plainText(product.description), 155)
  );
}

/** The first of several candidate strings that has any text in it, cleaned. */
export function firstText(...candidates: (string | null | undefined)[]): string {
  for (const candidate of candidates) {
    const text = plainText(candidate);
    if (text) return text;
  }
  return "";
}

const escapeForRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * A product name without a trailing brand.
 *
 * Some products were entered with the brand already on the end
 * ("… Bundle PDF | Meemi Art"). The site then appends the brand again when it
 * builds the page title, giving "… | Meemi Art | Meemi Art", and the same
 * suffix lands in the H1, the breadcrumb and the structured data. A product's
 * name should be the product's name; the brand is the page template's job.
 *
 * Strips any number of trailing `| Brand` / `– Brand` / `- Brand` suffixes for
 * either spelling of the brand. A dash only counts as a separator when it has
 * spaces on both sides, so a hyphenated name is never cut. If stripping would
 * leave nothing, the original is returned.
 */
export function stripBrandSuffix(name: string): string {
  const brands = [siteConfig.name, siteConfig.alternateName]
    .filter(Boolean)
    .map((brand) => escapeForRegExp(brand));
  const separator = String.raw`(?:\s*\|\s*|\s+[–—-]\s+)`;
  const pattern = new RegExp(`(?:${separator}(?:${brands.join("|")}))+\\s*$`, "i");
  const stripped = name.replace(pattern, "").trim();
  return stripped || name;
}
