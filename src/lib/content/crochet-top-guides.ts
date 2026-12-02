/**
 * The crochet-top page set: seven guides and one hub, from the owner's
 * "crochet-top-guides-v2" drafts.
 *
 * The words are the owner's, transcribed unchanged. Nothing here is written by
 * the developer: no number, source, measurement or claim has been added, and
 * every `[PLACEHOLDER]` is kept as written. A bracket that is not followed by a
 * `(url)` is a placeholder (see `lib/seo/inline.ts`).
 *
 * Release is one field. Every page starts as `draft`: `noindex, nofollow`, and
 * absent from the sitemap. Setting `status: "live"` and `updated` on one entry
 * publishes that page alone, which is how the owner approves them in order.
 * `scripts/test-seo.ts` refuses a `live` page that still has a placeholder.
 */
import { YARN_WEIGHTS, hookRangeLabel } from "@/lib/crochet/yarn-weights";
import { placeholdersIn } from "@/lib/seo/inline";

export type PageStatus = "draft" | "live";

export type GuideImage = {
  /** File name inside /public/learn/crochet-tops. */
  file: string;
  width: number;
  height: number;
  /**
   * Empty for a placeholder. A real photo must get alt text describing what it
   * shows when it replaces the placeholder under the same file name.
   */
  alt: string;
};

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "photo"; note: string }
  | { type: "images"; items: GuideImage[] }
  | { type: "steps"; items: { text: string; images?: GuideImage[] }[] }
  | { type: "table"; caption: string; columns: string[]; rows: string[][] };

export type GuideSection = { title: string; blocks: GuideBlock[] };

export type GuideLink = { label: string; href: string };

export const IMAGE_DIR = "/learn/crochet-tops";

type PageBase = {
  slug: string;
  /**
   * The page cover, 1200 x 630. Decorative on the page (empty alt) and also the
   * share image, where `alt` describes it.
   */
  cover: { file: string; alt: string };
  /** Site path of the page. */
  path: string;
  /** Used exactly as written; already ends in the brand. */
  seoTitle: string;
  metaDescription: string;
  status: PageStatus;
  /** ISO date (YYYY-MM-DD) the page was last changed. Required once live. */
  updated?: string;
  /**
   * Placeholders the owner has explicitly approved shipping while live, written
   * exactly as they appear. Anything else still open keeps a page from going
   * live (see `scripts/test-seo.ts`).
   */
  approvedPlaceholders?: string[];
};

export type CrochetTopGuide = PageBase & {
  kind: "guide";
  h1: string;
  eyebrow: string;
  /** The answer, shown as the page lead. The drafts ask for 40 to 60 words. */
  answer: string;
  byline: string;
  /**
   * The designer named in the byline. Article data names the same person, so
   * the markup says nothing the visible page does not.
   */
  authorName?: string;
  /** Shown before the first section, e.g. the photo placeholder. */
  intro?: GuideBlock[];
  sections: GuideSection[];
  faqHeading?: string;
  faq?: { q: string; a: string }[];
  /** The "Get the PDF" call to action on the main page. */
  pdfCta?: { heading: string; text: string };
  sources?: GuideLink[];
  /** Links shown at the end of the page (the internal link plan). */
  related: GuideLink[];
  /** True when a link to the main pattern should open the page too. */
  linkToPatternAtTop: boolean;
};

export type CrochetTopHub = PageBase & {
  kind: "hub";
  h1: string;
  intro: string;
  sections: { title: string; links: GuideLink[] }[];
};

export const PATTERN_PATH = "/resources/crochet-top-pattern";
const SIZE = "/resources/how-to-choose-crochet-top-size";
const YARN = "/resources/best-yarn-crochet-tops";
const FIT = "/resources/fix-crochet-top-fit";
const PLUS = "/resources/plus-size-crochet-top-guide";
const BEGINNER = "/resources/beginner-crochet-top-first-project";
const TANK = "/resources/crochet-tank-vs-crop-vs-halter-top";
const HUB = "/c/crochet-tops";

/** The byline name, supplied by the owner on 3 December 2026. */
const AUTHOR = `Mina Hart`;
const BY = `By ${AUTHOR}, Meemi Art designer.`;
const CYC = {
  label: `Craft Yarn Council, yarn weight standards`,
  href: `https://www.craftyarncouncil.com/weight.html`,
};

const patternLink: GuideLink = { label: `Easy crochet top pattern (free)`, href: PATTERN_PATH };

export const CROCHET_TOP_GUIDES: CrochetTopGuide[] = [
  {
    kind: "guide",
    slug: "crochet-top-pattern",
    cover: { file: `cover-crochet-top-pattern.png`, alt: `Crochet top with a yarn ball and hook` },
    path: PATTERN_PATH,
    seoTitle: `Easy Crochet Top Pattern (Free) | Meemi Art`,
    metaDescription: `Free easy crochet top pattern with a size chart, materials list and step-by-step instructions. Start your first summer top this weekend.`,
    status: "draft",
    h1: `Easy crochet top pattern (free)`,
    eyebrow: `Free pattern`,
    answer: `This free crochet top is a beginner-friendly summer top made in basic stitches: single crochet and double crochet. It uses [PLACEHOLDER] yarn and a [PLACEHOLDER] mm hook, and it fits bust sizes [PLACEHOLDER] to [PLACEHOLDER] inches. It takes about [PLACEHOLDER] hours. The full PDF adds more sizes and photos.`,
    byline: `By ${AUTHOR}, Meemi Art designer. Test-crocheted by Meemi Art, [date].`,
    authorName: AUTHOR,
    linkToPatternAtTop: false,
    intro: [
      {
        type: "images",
        items: [
          { file: `placeholder-flat-lay-top.png`, width: 1200, height: 1200, alt: `` },
          { file: `placeholder-model-top.png`, width: 1200, height: 1600, alt: `` },
          { file: `placeholder-stitch-closeup.png`, width: 1200, height: 1200, alt: `` },
        ],
      },
      {
        type: "photo",
        note: `[PHOTO: finished top, flat lay and on a model, with alt text: "Free easy crochet top pattern shown on a model, cream cotton yarn"]`,
      },
    ],
    sections: [
      {
        title: `Size chart`,
        blocks: [
          {
            type: "table",
            caption: `Crochet top sizes S to XL with bust, length, hook size and yarn weight`,
            columns: [`Size`, `Bust (in)`, `Length (in)`, `Hook (mm)`, `Yarn weight`],
            rows: [
              [`S`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`],
              [`M`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`],
              [`L`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`],
              [`XL`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`],
            ],
          },
          {
            type: "p",
            text: `Not sure which size? [How to choose a crochet top size](${SIZE}). Plus size? [Plus size crochet top guide](${PLUS}).`,
          },
        ],
      },
      {
        title: `Materials`,
        blocks: [
          {
            type: "ul",
            items: [
              `[PLACEHOLDER] yarn. Cotton is the best choice for summer tops. See [best yarn for crochet tops](${YARN}).`,
              `Hook: [PLACEHOLDER] mm`,
              `Scissors, yarn needle, stitch markers`,
            ],
          },
          { type: "images", items: [{ file: `book/essential-crochet-kit.webp`, width: 1200, height: 387, alt: `Basic crochet kit: scissors, blunt yarn needle, tape measure and locking stitch marker` }] },
          { type: "images", items: [ { file: `placeholder-yarn-and-hook.png`, width: 1200, height: 900, alt: `` } ] },
        ],
      },
      {
        title: `Gauge`,
        blocks: [
          {
            type: "p",
            text: `[PLACEHOLDER: stitches and rows for a 4 inch (10 cm) square]. Gauge is the most common reason a top comes out the wrong size. Make a 4 inch swatch before you start.`,
          },
          { type: "images", items: [{ file: `book/gauge-swatch-measuring.webp`, width: 1200, height: 667, alt: `Measuring stitches and rows inside a 10 cm (4 in) area of a gauge swatch` }] },
        ],
      },
      {
        title: `Abbreviations`,
        blocks: [
          { type: "p", text: `Written in US terms. See [crochet abbreviations](/resources/abbreviations).` },
        ],
      },
      {
        title: `Instructions`,
        blocks: [
          {
            type: "steps",
            // Steps 1, 2 and 5 use technique diagrams from the owner's book. Steps 3
            // and 4 stay placeholders until the test top has real step photos.
            items: [
              { text: `[PLACEHOLDER]`, images: [{ file: `book/foundation-chain-steps.webp`, width: 1200, height: 800, alt: `Five steps for making and counting a foundation chain` }] },
              { text: `[PLACEHOLDER]`, images: [{ file: `book/single-crochet-turning-rows.webp`, width: 776, height: 1400, alt: `How to work single crochet and turn at the end of a row` }] },
              { text: `[PLACEHOLDER]`, images: [{ file: `placeholder-step-3.png`, width: 800, height: 600, alt: `` }] },
              { text: `[PLACEHOLDER]`, images: [{ file: `placeholder-step-4.png`, width: 800, height: 600, alt: `` }] },
              { text: `[PLACEHOLDER]`, images: [{ file: `book/fastening-off-steps.webp`, width: 1200, height: 800, alt: `Three steps for fastening off: cut the yarn, pull the tail through and tighten` }, { file: `book/weaving-in-ends-steps.webp`, width: 1200, height: 800, alt: `Four steps for weaving in yarn ends with a yarn needle` }] },
            ],
          },
        ],
      },
    ],
    faqHeading: `Common questions`,
    faq: [
      {
        q: `Is this pattern beginner friendly?`,
        a: `Yes. It uses only single crochet, double crochet and chain stitches. If you can make a basic square, you can make this top. Most beginners finish in [PLACEHOLDER] hours.`,
      },
      {
        q: `What yarn should I use for a summer top?`,
        a: `Use a cotton or cotton blend in DK or worsted weight. Cotton is cool to wear and holds its shape better than acrylic in warm weather. Check the [Craft Yarn Council yarn weight standards](${CYC.href}) if you are unsure about weight.`,
      },
      {
        q: `What do I do if my top is too tight or too loose?`,
        a: `Check your gauge first, then change the hook size by one step. See [how to fix a crochet top that is too big or too small](${FIT}).`,
      },
    ],
    pdfCta: {
      heading: `Want the full pattern?`,
      text: `The full PDF includes more sizes, a photo for each step, and a finishing guide.`,
    },
    sources: [CYC],
    related: [
      { label: `How to choose a crochet top size`, href: SIZE },
      { label: `Best yarn for crochet tops`, href: YARN },
      { label: `Crochet abbreviations`, href: `/resources/abbreviations` },
      { label: `How to fix a crochet top that is too big or too small`, href: FIT },
      { label: `Plus size crochet top guide`, href: PLUS },
      { label: `Free crochet top patterns`, href: HUB },
    ],
  },
  {
    kind: "guide",
    slug: "how-to-choose-crochet-top-size",
    cover: { file: `cover-how-to-choose-crochet-top-size.png`, alt: `Pattern sheet with a crochet top and size tag` },
    path: SIZE,
    seoTitle: `How to Choose a Crochet Top Size (Bust Guide) | Meemi Art`,
    metaDescription: `Measure your bust and choose the right crochet top size. Learn how ease, gauge and yarn choice change the final fit.`,
    status: "draft",
    h1: `How to choose a crochet top size`,
    eyebrow: `Guide`,
    answer: `To choose a crochet top size, measure the fullest part of your bust, add 2 to 6 inches of ease for the fit you want, then pick the size on the chart closest to that number. Crochet does not stretch like knitting, so always make a gauge swatch first and adjust the hook size if your stitches do not match the pattern.`,
    byline: BY,
    authorName: AUTHOR,
    linkToPatternAtTop: true,
    sections: [
      {
        title: `Step 1: Measure your bust`,
        blocks: [
          {
            type: "p",
            text: `Wrap a soft tape measure around the fullest part of your bust, level under your arms. Keep the tape snug but not tight. Write the number down.`,
          },
        ],
      },
      {
        title: `Step 2: Choose your ease`,
        blocks: [
          {
            type: "p",
            text: `Ease is the extra room in the top. A close fit uses about 0 to 2 inches of ease. A relaxed fit uses about 4 to 6 inches. [PLACEHOLDER: confirm the ease used in each Meemi Art pattern.]`,
          },
        ],
      },
      {
        title: `Step 3: Check the size chart`,
        blocks: [
          {
            type: "p",
            text: `Pick the size whose bust measurement matches your bust plus your chosen ease. If you fall between two sizes, choose the larger size for a cotton top. Cotton holds its shape but does not stretch much.`,
          },
        ],
      },
      {
        title: `Step 4: Make a gauge swatch`,
        blocks: [
          {
            type: "p",
            text: `Crochet a 4 inch (10 cm) square in the stitch used in the pattern. Count the stitches and rows across the middle. If your swatch has more stitches than the pattern, go up one hook size. If it has fewer, go down one hook size.`,
          },
          { type: "images", items: [{ file: `book/gauge-swatch-measuring.webp`, width: 1200, height: 667, alt: `Measuring stitches and rows inside a 10 cm (4 in) area of a gauge swatch` }] },
        ],
      },
      {
        title: `Common mistakes`,
        blocks: [
          { type: "ul", items: [`Measuring over clothing`, `Skipping the swatch`, `Changing yarn weight without checking gauge`] },
        ],
      },
      {
        title: `Stats to remember`,
        blocks: [
          {
            type: "p",
            text: `In most crochet tops, a one-hook-size change can change the width by several inches, so the swatch is worth the 20 minutes. [PLACEHOLDER: add your own test measurement from the Meemi Art test top.]`,
          },
        ],
      },
    ],
    faqHeading: `FAQ`,
    faq: [
      {
        q: `How much ease should a crochet top have?`,
        a: `Use 0 to 2 inches for a close fit and 4 to 6 inches for a relaxed fit. Cotton tops usually look best with some positive ease.`,
      },
      {
        q: `Does crochet stretch?`,
        a: `Crochet stretches less than knitting, so the size you make is close to the size you wear. Always check gauge before you start.`,
      },
      {
        q: `What if I fall between two sizes?`,
        a: `Choose the larger size for summer tops made with cotton, then shorten the straps or work fewer rows if needed.`,
      },
    ],
    related: [{ label: `The crochet top pattern`, href: PATTERN_PATH }],
  },
  {
    kind: "guide",
    slug: "crochet-tank-vs-crop-vs-halter-top",
    cover: { file: `cover-crochet-tank-vs-crop-vs-halter-top.png`, alt: `Comparison chart with a crochet top and pencil` },
    path: TANK,
    seoTitle: `Crochet Tank Top vs Crop Top vs Halter Top: Which to Make First | Meemi Art`,
    metaDescription: `Tank, crop or halter? Compare the three crochet tops by difficulty, fit and yarn, and pick the best first summer project.`,
    // Approved by the owner on 3 December 2026.
    status: "live",
    updated: "2026-12-03",
    h1: `Crochet tank top vs crop top vs halter top`,
    eyebrow: `Comparison`,
    answer: `For a first crochet top, make the tank top. It has a simple shape, the fit is forgiving, and it uses the same basic stitches as the other two. The crop top is the next step, and the halter top is best after you have shaped one top, because the neck shaping takes practice.`,
    byline: BY,
    authorName: AUTHOR,
    linkToPatternAtTop: true,
    sections: [
      {
        title: `Comparison table`,
        blocks: [
          {
            type: "table",
            caption: `Tank top, crop top and halter top compared by fit, difficulty and yarn`,
            columns: [`Feature`, `Tank top`, `Crop top`, `Halter top`],
            rows: [
              [`Fit`, `Fitted or relaxed, full length`, `Short, ends above the waist`, `Fitted, ties behind the neck`],
              [`Difficulty`, `Easy`, `Easy to medium`, `Medium (neck shaping)`],
              [`Best yarn`, `Cotton`, `Cotton`, `Cotton or cotton blend`],
              [`Good first project?`, `Yes`, `Yes, after a tank`, `After a tank top`],
            ],
          },
        ],
      },
      {
        title: `Our pick and why`,
        blocks: [
          {
            type: "p",
            text: `Start with the tank top. The body is one simple shape, so you can focus on gauge and sizing. Once you can measure and fit a tank, the crop top is a short change in length. The halter top adds shaping at the neck, so save it for your third or fourth top.`,
          },
        ],
      },
    ],
    related: [
      patternLink,
      { label: `How to choose a crochet top size`, href: SIZE },
      { label: `Beginner crochet top: your first project`, href: BEGINNER },
    ],
  },
  {
    kind: "guide",
    slug: "best-yarn-crochet-tops",
    cover: { file: `cover-best-yarn-crochet-tops.png`, alt: `Yarn ball with a leaf and loose yarn` },
    path: YARN,
    seoTitle: `Best Yarn for Crochet Tops: Cotton vs Acrylic | Meemi Art`,
    metaDescription: `The best yarn for crochet tops is usually cotton in DK or worsted weight. Compare cotton and acrylic for summer tops, with weight tips.`,
    status: "draft",
    h1: `Best yarn for crochet tops`,
    eyebrow: `Guide`,
    answer: `Cotton is the best yarn for most crochet tops, because it is breathable, holds its shape and feels cool in warm weather. Use a DK or worsted weight yarn. Acrylic is lighter and cheaper but can warm you up and pill over time. Always check the gauge on your pattern before you buy.`,
    byline: `By ${AUTHOR}, Meemi Art designer. Tested with [PLACEHOLDER: yarns tested].`,
    authorName: AUTHOR,
    linkToPatternAtTop: true,
    sections: [
      {
        title: `Cotton`,
        blocks: [
          {
            type: "ul",
            items: [
              `Breathable and cool in warm weather`,
              `Holds its shape well`,
              `Heavier than acrylic at the same weight, so check gauge carefully`,
              `Stretches a little with wear. Expect the top to grow about [PLACEHOLDER] percent after a few washes. [PLACEHOLDER: confirm from test top]`,
            ],
          },
        ],
      },
      {
        title: `Acrylic`,
        blocks: [{ type: "ul", items: [`Light and soft, usually cheaper`, `Warms up quickly`, `Can pill after regular wear`] }],
      },
      {
        title: `Yarn weight`,
        blocks: [
          {
            type: "p",
            text: `Most summer tops use DK (light) or worsted (medium) weight. The [Craft Yarn Council yarn weight standards](${CYC.href}) list the stitch counts for each weight. See [yarn weights explained](/resources/yarn-weights).`,
          },
          {
            type: "images",
            items: [
              {
                file: `yarn-weight-chart.png`,
                width: 1200,
                height: 1192,
                alt: `Yarn weight chart for crochet: weights 0 to 7 with names, single crochet stitches per 4 inches and recommended hooks`,
              },
            ],
          },
          {
            type: "table",
            caption: `Yarn weights 0 to 7 with crochet stitches per 4 inches and recommended hook range`,
            columns: [`Weight`, `Name`, `Stitches per 4 in`, `Hook`],
            // The site's own yarn weight data, the same figures as the chart.
            rows: YARN_WEIGHTS.map((weight) => [
              String(weight.number),
              weight.name,
              weight.crochetGauge,
              hookRangeLabel(weight),
            ]),
          },
          { type: "images", items: [{ file: `book/yarn-thickness-comparison.webp`, width: 1200, height: 927, alt: `Yarn strands from thinner to thicker` }, { file: `book/yarn-texture-types.webp`, width: 1200, height: 927, alt: `Six yarn textures: smooth plied, ribbon, fuzzy, bouclé, chenille and thick-and-thin` }] },
        ],
      },
      {
        title: `Our recommendation`,
        blocks: [
          {
            type: "p",
            text: `Pick a cotton or cotton blend in DK or worsted weight, and make a gauge swatch with the yarn you plan to use.`,
          },
        ],
      },
    ],
    faqHeading: `FAQ`,
    faq: [
      {
        q: `What is the best yarn for crochet tops?`,
        a: `Cotton in DK or worsted weight is the best choice for most summer tops. It is cool, breathable and holds its shape.`,
      },
      {
        q: `Can I use acrylic for a crochet top?`,
        a: `Yes, but acrylic can feel warm and may pill. Choose a soft, smooth acrylic, and check the gauge first.`,
      },
      {
        q: `How much yarn do I need for a crochet top?`,
        a: `This depends on the size. [PLACEHOLDER: yardage for S, M, L from the test top.]`,
      },
    ],
    sources: [CYC],
    related: [patternLink, { label: `Yarn weights explained`, href: `/resources/yarn-weights` }],
  },
  {
    kind: "guide",
    slug: "beginner-crochet-top-first-project",
    cover: { file: `cover-beginner-crochet-top-first-project.png`, alt: `Crochet hook with yarn and a heart` },
    path: BEGINNER,
    seoTitle: `Beginner Crochet Top: Your First Project Guide | Meemi Art`,
    metaDescription: `New to crochet? Learn the stitches, tools and steps to make your first crochet top, with a free beginner pattern.`,
    status: "draft",
    h1: `Beginner crochet top: your first project`,
    eyebrow: `Guide`,
    answer: `Your first crochet top takes about [PLACEHOLDER] hours if you already know chain, single crochet and double crochet. You need a hook, cotton yarn, scissors and a yarn needle. Make a gauge swatch, follow the steps in order, and check your stitch count after each row. The free tank top pattern is a good place to start.`,
    byline: BY,
    authorName: AUTHOR,
    linkToPatternAtTop: true,
    sections: [
      {
        title: `Stitches you need`,
        blocks: [
          { type: "ul", items: [`Chain (ch)`, `Single crochet (sc)`, `Double crochet (dc)`, `Slip stitch (sl st)`] },
          { type: "images", items: [{ file: `book/foundation-chain-steps.webp`, width: 1200, height: 800, alt: `Five steps for making and counting a foundation chain` }, { file: `book/single-crochet-turning-rows.webp`, width: 776, height: 1400, alt: `How to work single crochet and turn at the end of a row` }, { file: `book/double-crochet-steps.webp`, width: 1200, height: 800, alt: `Steps for working a double crochet stitch` }, { file: `book/slip-stitch-steps.webp`, width: 1200, height: 800, alt: `Steps for working a slip stitch` }] },
          { type: "images", items: [{ file: `book/slip-knot-steps.webp`, width: 1200, height: 800, alt: `Seven steps for tying a slip knot on a crochet hook` }, { file: `book/holding-the-hook.webp`, width: 1128, height: 1394, alt: `Pencil grip and knife grip for holding a crochet hook` }, { file: `book/yarn-over-types.webp`, width: 1200, height: 600, alt: `Standard yarn over, yarn under, and two wraps on the hook` }, { file: `book/essential-crochet-kit.webp`, width: 1200, height: 387, alt: `Basic crochet kit: scissors, blunt yarn needle, tape measure and locking stitch marker` }] },
          {
            type: "p",
            text: `Practice each stitch on a small swatch first. See [crochet abbreviations](/resources/abbreviations).`,
          },
        ],
      },
      {
        title: `Steps`,
        blocks: [
          {
            type: "ol",
            items: [
              `Make a gauge swatch ([how to choose a size](${SIZE}))`,
              `Work the foundation chain`,
              `Work the first row, then count your stitches`,
              `Work the body rows`,
              `Finish the edges and weave in ends`,
            ],
          },
        ],
      },
      {
        title: `Common beginner mistakes`,
        blocks: [{ type: "ul", items: [`Counting stitches only at the end`, `Chains that are too tight`, `Skipping the swatch`] }],
      },
    ],
    faqHeading: `FAQ`,
    faq: [
      {
        q: `How long does a first crochet top take?`,
        a: `About [PLACEHOLDER] hours for an experienced beginner, longer for a first project. Plan one to two weekends.`,
      },
      {
        q: `Do I need special tools?`,
        a: `No. You need a hook in the size on the pattern, cotton yarn, scissors, a yarn needle and stitch markers.`,
      },
      {
        q: `Which top should I make first?`,
        a: `A tank top. See [tank vs crop vs halter](${TANK}).`,
      },
    ],
    related: [{ label: `Get the easy crochet top pattern`, href: PATTERN_PATH }],
  },
  {
    kind: "guide",
    slug: "fix-crochet-top-fit",
    cover: { file: `cover-fix-crochet-top-fit.png`, alt: `Scissors with a yarn needle and crochet top` },
    path: FIT,
    seoTitle: `How to Fix a Crochet Top That Is Too Big or Too Small | Meemi Art`,
    metaDescription: `Top too tight, too loose or too long? Simple fixes for crochet tops, from changing hook size to shortening straps.`,
    status: "draft",
    h1: `How to fix a crochet top that is too big or too small`,
    eyebrow: `Guide`,
    answer: `If a crochet top is too tight, go up one hook size and check your gauge. If it is too loose, go down one hook size. If it is too long, undo the last few rows and work fewer body rows. Most fit problems come from gauge, so check that first before changing the pattern.`,
    byline: `By ${AUTHOR}, Meemi Art designer. Fixes tested on the Meemi Art test top.`,
    authorName: AUTHOR,
    linkToPatternAtTop: true,
    sections: [
      {
        title: `Too tight`,
        blocks: [
          {
            type: "ul",
            items: [
              `Go up one hook size, then check the gauge again`,
              `Lengthen the straps by [PLACEHOLDER] chains`,
              `Add one row above the bust only if the pattern allows it`,
            ],
          },
          { type: "images", items: [{ file: `book/weaving-in-ends-steps.webp`, width: 1200, height: 800, alt: `Four steps for weaving in yarn ends with a yarn needle` }, { file: `book/crocheting-over-yarn-tails.webp`, width: 1200, height: 600, alt: `Laying the yarn tail along the stitch tops and crocheting over it` }] },
        ],
      },
      {
        title: `Too loose`,
        blocks: [
          {
            type: "ul",
            items: [
              `Go down one hook size`,
              `Work the bust band with one fewer stitch per repeat [PLACEHOLDER: confirm for each pattern]`,
              `Shorten the straps`,
            ],
          },
        ],
      },
      {
        title: `Too long`,
        blocks: [
          {
            type: "ul",
            items: [`Undo the last rows and work fewer body rows`, `Remember that cotton can grow a little with wear`],
          },
          { type: "images", items: [{ file: `book/undo-stitches-frogging.webp`, width: 1200, height: 800, alt: `Four steps for undoing stitches back to the working loop` }] },
        ],
      },
    ],
    faqHeading: `FAQ`,
    faq: [
      {
        q: `Can I fix a crochet top after it is finished?`,
        a: `Yes, for straps and length. Fit changes at the bust are harder, so check gauge before you start.`,
      },
      {
        q: `Why is my top too big when I followed the pattern?`,
        a: `Usually your gauge is looser than the pattern. Make a swatch and change the hook size.`,
      },
    ],
    related: [{ label: `Easy crochet top pattern`, href: PATTERN_PATH }],
  },
  {
    kind: "guide",
    slug: "plus-size-crochet-top-guide",
    cover: { file: `cover-plus-size-crochet-top-guide.png`, alt: `Crochet top with a heart and size tag` },
    path: PLUS,
    seoTitle: `Plus Size Crochet Top Guide and Free Pattern | Meemi Art`,
    metaDescription: `How to choose a plus size crochet top, with fit tips, a size guide and a free pattern to start with.`,
    status: "draft",
    h1: `Plus size crochet top guide`,
    eyebrow: `Guide`,
    answer: `A plus size crochet top fits best when you measure the fullest part of your bust and hips, add [PLACEHOLDER] inches of ease, and choose a size from a chart that includes plus sizes. Most patterns stop at XL, so check the size range before you buy. Make a gauge swatch, because a plus size top uses more yarn and more stitches per row.`,
    byline: BY,
    authorName: AUTHOR,
    linkToPatternAtTop: true,
    sections: [
      {
        title: `Who this guide is for`,
        blocks: [
          {
            type: "p",
            text: `Anyone looking for a crochet top in sizes beyond the standard chart. Meemi Art's free pattern goes up to [PLACEHOLDER: largest size tested].`,
          },
        ],
      },
      {
        title: `Size chart for plus sizes`,
        blocks: [
          {
            type: "table",
            caption: `Plus size crochet top sizes 1X to 3X with bust, hips, length and hook size`,
            columns: [`Size`, `Bust (in)`, `Hips (in)`, `Length (in)`, `Hook (mm)`],
            rows: [
              [`1X`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`],
              [`2X`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`],
              [`3X`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`, `[PLACEHOLDER]`],
            ],
          },
        ],
      },
      {
        title: `Fit tips`,
        blocks: [
          {
            type: "ul",
            items: [
              `Measure bust and hips, and choose the larger size if the two numbers fall in different sizes`,
              `Add ease: 4 to 6 inches for a relaxed fit`,
              `Use cotton or a cotton blend in DK or worsted weight for structure`,
            ],
          },
        ],
      },
      {
        title: `Yardage`,
        blocks: [
          {
            type: "p",
            text: `A plus size top uses about [PLACEHOLDER] percent more yarn than the smallest size. [PLACEHOLDER: yardage per size from the test top.]`,
          },
        ],
      },
    ],
    faqHeading: `FAQ`,
    faq: [
      {
        q: `What size should a plus size crochet top be?`,
        a: `Choose the size that matches your bust measurement plus 4 to 6 inches of ease for a relaxed fit.`,
      },
      {
        q: `Is there a free plus size crochet top pattern?`,
        a: `[PLACEHOLDER: link to the free plus size pattern once published.]`,
      },
      {
        q: `Does a plus size crochet top use more yarn?`,
        a: `Yes. [PLACEHOLDER: yardage numbers.]`,
      },
    ],
    related: [
      { label: `How to choose a crochet top size`, href: SIZE },
      { label: `Crochet top pattern`, href: PATTERN_PATH },
    ],
  },
];

export const CROCHET_TOP_HUB: CrochetTopHub = {
  kind: "hub",
  slug: "crochet-tops",
  cover: { file: `cover-crochet-tops-hub.png`, alt: `Loop the yarn ball with a crochet top and flower` },
  path: HUB,
  seoTitle: `Free Crochet Top Patterns for Summer | Meemi Art`,
  metaDescription: `Free crochet top patterns for beginners and beyond: tank, crop, halter and plus size tops, with size guides and yarn tips.`,
  status: "draft",
  h1: `Free crochet top patterns`,
  intro: `[PLACEHOLDER: write after the main pattern is final.]`,
  sections: [
    {
      title: `Beginner tops`,
      links: [patternLink, { label: `Beginner crochet top: your first project`, href: BEGINNER }],
    },
    { title: `Tank tops`, links: [{ label: `Crochet tank top vs crop top vs halter top`, href: TANK }] },
    { title: `Crop tops`, links: [{ label: `Crochet tank top vs crop top vs halter top`, href: TANK }] },
    { title: `Halter tops`, links: [{ label: `Crochet tank top vs crop top vs halter top`, href: TANK }] },
    { title: `Plus size tops`, links: [{ label: `Plus size crochet top guide`, href: PLUS }] },
  ],
};

export const guideBySlug = (slug: string): CrochetTopGuide => {
  const guide = CROCHET_TOP_GUIDES.find((entry) => entry.slug === slug);
  if (!guide) throw new Error(`No crochet top guide called ${slug}`);
  return guide;
};

/** All eight pages, in the order the owner approves them. */
export const CROCHET_TOP_PAGES: (CrochetTopGuide | CrochetTopHub)[] = [
  guideBySlug("crochet-top-pattern"),
  CROCHET_TOP_HUB,
  guideBySlug("how-to-choose-crochet-top-size"),
  guideBySlug("best-yarn-crochet-tops"),
  guideBySlug("crochet-tank-vs-crop-vs-halter-top"),
  guideBySlug("beginner-crochet-top-first-project"),
  guideBySlug("fix-crochet-top-fit"),
  guideBySlug("plus-size-crochet-top-guide"),
];

/** Pages the owner has approved. Only these are indexable and in the sitemap. */
export const livePages = () => CROCHET_TOP_PAGES.filter((page) => page.status === "live");

export const liveGuides = () =>
  CROCHET_TOP_GUIDES.filter((guide) => guide.status === "live");

/** Paths of crochet-top pages that are not live yet. Nothing may link to these. */
export const draftPaths = () =>
  new Set(CROCHET_TOP_PAGES.filter((page) => page.status !== "live").map((page) => page.path));

/** Every string on a page that the owner wrote, for placeholder counting. */
export function pageStrings(page: CrochetTopGuide | CrochetTopHub): string[] {
  const out: string[] = [page.seoTitle, page.metaDescription, page.h1];
  const blockStrings = (block: GuideBlock): string[] =>
    block.type === "p"
      ? [block.text]
      : block.type === "ul" || block.type === "ol"
        ? block.items
        : block.type === "photo"
          ? [block.note]
          : block.type === "images"
            ? block.items.map((item) => item.alt)
            : block.type === "steps"
              ? block.items.map((item) => item.text)
              : [block.caption, ...block.columns, ...block.rows.flat()];

  if (page.kind === "hub") {
    out.push(page.intro);
    return out;
  }
  out.push(page.answer, page.byline);
  for (const block of page.intro ?? []) out.push(...blockStrings(block));
  for (const section of page.sections) {
    out.push(section.title);
    for (const block of section.blocks) out.push(...blockStrings(block));
  }
  for (const item of page.faq ?? []) out.push(item.q, item.a);
  return out;
}

/** Open placeholders for one page, in reading order. */
export function openPlaceholders(page: CrochetTopGuide | CrochetTopHub): string[] {
  return pageStrings(page).flatMap((text) => placeholdersIn(text));
}
