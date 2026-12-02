# Meemi Art: developer asset list and extra tasks

Status: drafts. Nothing here is published. Owner approves each item before it goes live.

## 1. Image assets

| File | Size | Use on | Alt text |
|---|---|---|---|
| hook-size-chart.svg | 1200 x 1500 | /resources/hook-sizes (new tops section) | Crochet hook size chart showing US letter and number sizes with metric millimetre equivalents from B-1 (2.25 mm) to K-10½ (6.5 mm) |
| yarn-weight-chart.svg | 1200 x 1200 | /resources/yarn-weights | Yarn weight chart listing weights 0 to 6 with names, stitches per 4 inches and typical hook sizes |
| og-crochet-top-pattern.svg | 1200 x 630 | Social share image for /resources/crochet-top-pattern (og:image and twitter:image) | Easy crochet top pattern, free, beginner friendly, with size chart and step-by-step instructions |

Export notes:
- Export each SVG to PNG at 2x for the site (for example 2400 x 3000 for the hook size chart) and serve the PNG, keeping the SVG as the source file.
- Replace the placeholder box in og-crochet-top-pattern.svg with a real photo of the finished top before publishing. Do not publish the placeholder.
- Compress PNGs to under 200 KB each.
- Add width and height attributes to every image to avoid layout shift.

## 2. Photos still needed (not yet created)

- Finished crochet top: flat lay and on a model (for the main pattern page and the og image)
- Close-up of the stitch texture
- Step photos for the main pattern (one per step)
- Yarn and hook photos for the materials section

Photographs must come from your own test top. Do not use stock photos or photos of a model without a release.

## 3. Extra tasks for the developer

Setup and tracking:
- Confirm GA4 property p554907875 is receiving data on the live site
- Add the Pinterest tag once the owner approves the Pinterest changes
- Submit the updated sitemap.xml in Search Console (sc-domain:meemiart.com)
- Check that robots.txt does not block /resources/ or /c/

Structured data:
- Article schema on each guide
- FAQPage schema on any page with an FAQ section
- BreadcrumbList on resource and category pages
- Product schema only on pages that sell a pattern (not on guides)

Performance and technical:
- Serve images in WebP or PNG at the sizes above, with width and height
- Keep the main pattern page under 2.5 seconds on mobile (check PageSpeed Insights before going live)
- Keep one canonical host: https://www.meemiart.com

Measurement:
- Add a simple event for clicks on the "Get the PDF on Etsy" button, so we can see how many free-page visitors go to the paid pattern

## 4. Owner-only tasks (you do these, not the developer)

- Test-crochet the top and send real measurements, stitch counts and gauge so the placeholders can be filled
- Take the photos listed in section 2
- Approve each page before it is published
- Decide the Etsy listing link for the "Get the PDF" button
- Approve the Pinterest and Instagram changes listed in the project brief
