# Meemi Art brand assets for the crochet top pages

Built from the Meemi Art Figma file (Illustrations page, Elements and Cast) and the Plum Studio tokens:
plum #24113F, violet #6D43C9, tint #EFE7FB, blob #DCCDF2, page #FBF8FF, muted #5F5275.
Fonts: Bricolage Grotesque (headings), Figtree (body). Fonts are embedded in the SVGs that have text.

Every asset has an SVG (source) and a PNG (ready to upload). These replace the earlier off-brand files
(hook-size-chart.svg, yarn-weight-chart.svg, og-crochet-top-pattern.svg and the placeholders/ folder in the outputs root).

Illustration rules followed: Learn-cover recipe (tint, soft blob, 1 hero object, 2 helpers, 1 accent), plum outlines,
flat fills. No Meemi on these pages. Loop (crochet cast) appears only on the hub cover, because it is a category page.
The crochet top object is new, drawn in the same style; it is not yet in Figma.

## covers/ (1200 x 630, use as the page cover and og:image)
All covers are decorative on the page (alt=""). Use the alt text below only where the image carries meaning, such as og:image alt.

| File | Page | Alt text |
|---|---|---|
| cover-crochet-top-pattern | /resources/crochet-top-pattern | Crochet top with a yarn ball and hook |
| cover-crochet-tops-hub | /c/crochet-tops | Loop the yarn ball with a crochet top and flower |
| cover-how-to-choose-crochet-top-size | /resources/how-to-choose-crochet-top-size | Pattern sheet with a crochet top and size tag |
| cover-crochet-tank-vs-crop-vs-halter-top | /resources/crochet-tank-vs-crop-vs-halter-top | Comparison chart with a crochet top and pencil |
| cover-best-yarn-crochet-tops | /resources/best-yarn-crochet-tops | Yarn ball with a leaf and loose yarn |
| cover-beginner-crochet-top-first-project | /resources/beginner-crochet-top-first-project | Crochet hook with yarn and a heart |
| cover-fix-crochet-top-fit | /resources/fix-crochet-top-fit | Scissors with a yarn needle and crochet top |
| cover-plus-size-crochet-top-guide | /resources/plus-size-crochet-top-guide | Crochet top with a heart and size tag |

## charts/ (informative images, need alt text)
| File | Page | Alt text |
|---|---|---|
| hook-size-chart | /resources/hook-sizes | Crochet hook size chart: US sizes B-1 (2.25 mm) to K-10½ (6.5 mm) with metric equivalents and matching yarn weights |
| yarn-weight-chart | /resources/yarn-weights and /resources/best-yarn-crochet-tops | Yarn weight chart for crochet: weights 0 to 7 with names, single crochet stitches per 4 inches and recommended hooks |

Also put the chart data in an HTML table on the page, so search engines and AI tools can read it.

## placeholders/ (replace with real photos before publishing)
placeholder-flat-lay-top (1200x1200), placeholder-model-top (1200x1600), placeholder-stitch-closeup (1200x1200),
placeholder-yarn-and-hook (1200x900), placeholder-step-1 to 5 (800x600).
Keep the same file names when swapping in the real photos. Never publish a page with a placeholder showing.

## pins/ (1000 x 1500, Pinterest)
pin-1-crochet-top-pattern, pin-2-crochet-top-size, pin-3-cotton-yarn-tops, pin-4-plus-size-top, pin-5-tank-crop-halter.
Post only after the linked page is live. Titles and descriptions are in the chat and the project brief.

## Export notes for the developer
- Use the PNGs on the site, compressed under 200 KB, with width and height set.
- For retina, re-render the SVG at 2x.
- Covers and decorative images: alt="" and loading="lazy" below the fold.

## book-images/ (from "Crochet for Beginners" by Meemi Art, WebP, under 200 KB each)
Technique diagrams from your own book. They are informative, so each needs alt text. They show techniques,
not the crochet top itself, so steps 3 and 4 of the main pattern and the finished-top photos still need real photos.

| File | Use on | Alt text |
|---|---|---|
| foundation-chain-steps | Main pattern step 1; beginner guide | Five steps for making and counting a foundation chain |
| single-crochet-turning-rows | Main pattern step 2 (if the first row is sc); beginner guide | How to work single crochet and turn at the end of a row |
| double-crochet-steps | Main pattern step 2 (if the first row is dc); beginner guide | Steps for working a double crochet stitch |
| fastening-off-steps | Main pattern step 5 | Three steps for fastening off: cut the yarn, pull the tail through and tighten |
| weaving-in-ends-steps | Main pattern step 5; fit fix guide | Four steps for weaving in yarn ends with a yarn needle |
| slip-knot-steps | Beginner guide | Seven steps for tying a slip knot on a crochet hook |
| half-double-crochet-steps | Beginner guide | Steps for working a half double crochet stitch |
| slip-stitch-steps | Beginner guide | Steps for working a slip stitch |
| yarn-over-types | Beginner guide | Standard yarn over, yarn under, and two wraps on the hook |
| holding-the-hook | Beginner guide; /resources/hook-sizes | Pencil grip and knife grip for holding a crochet hook |
| essential-crochet-kit | Beginner guide (tools); main pattern materials | Basic crochet kit: scissors, blunt yarn needle, tape measure and locking stitch marker |
| crochet-hook-anatomy | /resources/hook-sizes | Parts of a crochet hook: tip, throat, shaft, thumb rest and handle |
| gauge-swatch-measuring | Size guide; main pattern gauge section | Measuring stitches and rows inside a 10 cm (4 in) area of a gauge swatch |
| yarn-texture-types | Yarn guide | Six yarn textures: smooth plied, ribbon, fuzzy, bouclé, chenille and thick-and-thin |
| yarn-thickness-comparison | Yarn guide; /resources/yarn-weights | Yarn strands from thinner to thicker |
| undo-stitches-frogging | Fit fix guide | Four steps for undoing stitches back to the working loop |
| crocheting-over-yarn-tails | Fit fix guide (tidy finishing) | Laying the yarn tail along the stitch tops and crocheting over it |
| magic-ring-steps | /blog/how-to-crochet-magic-ring | Four steps for making a magic ring |
| book-cover-crochet-for-beginners | Beginner guide and hub, as a "Get the book" card, only once the book is on sale | Cover of Crochet for Beginners by Meemi Art |
