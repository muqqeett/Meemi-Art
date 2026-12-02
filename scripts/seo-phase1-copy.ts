/**
 * SEO phase 1: the copy that lives in the database.
 *
 * Three pages take their title, description and heading from rows rather than
 * from code, so they cannot be changed by a deploy:
 *
 *   product  crochet-dog-coat-pattern-pdf
 *   product  crochet-christmas-ornament-pattern-bundle-pdf-meemi-art
 *   article  how-to-crochet-magic-ring
 *
 * The values are the owner's, from the SEO handover document, word for word.
 * Nothing here is written or inferred by this script.
 *
 * Run against whichever database `DATABASE_URL` points at:
 *
 *   npm run seo:copy                 dry run — prints every change, writes nothing
 *   npm run seo:copy -- --apply      backs up the current values, then writes
 *   npm run seo:copy -- --only <slug>[,<slug>] [--apply]   limit either to those rows
 *   npm run seo:copy -- --include-held   also consider rows the owner has not approved
 *
 * A dry run is the default and `--apply` is the only way to write. Each run
 * with `--apply` first saves the values it is about to replace to
 * `.seo-backups/seo-phase1-<timestamp>.json` (git-ignored), and `--restore
 * <file>` puts them back.
 *
 * Title convention, because the two models differ:
 *   - a product's `seoTitle` is used exactly as written, so it carries the brand;
 *   - an article's `seoTitle` goes through the site template, which appends
 *     " | Meemi Art", so it is stored without it.
 *
 * Only fields that differ are written, `name`/`title` (the H1) included.
 */
import "dotenv/config";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

/**
 * `held` rows are in the owner's copy but not approved yet. They are skipped
 * (and named in the output) unless `--include-held` is passed.
 */
type ProductCopy = { slug: string; name: string; seoTitle: string; seoDescription: string; held?: boolean };
type ArticleCopy = { slug: string; title: string; seoTitle: string; seoDescription: string; held?: boolean };

const PRODUCTS: ProductCopy[] = [
  {
    slug: "crochet-dog-coat-pattern-pdf",
    name: "Crochet Dog Coat Pattern PDF",
    seoTitle: "Crochet Dog Coat Pattern PDF, Easy Dog Sweater | Meemi Art",
    seoDescription:
      "Easy crochet dog coat pattern PDF with sizing and photo steps. Make a warm wrap sweater for your dog. Instant download.",
  },
  {
    // Held back by the owner on 3 December 2026 (the page already hides the
    // trailing brand in its name, and the stored name may feed Paddle or admin).
    held: true,
    slug: "crochet-christmas-ornament-pattern-bundle-pdf-meemi-art",
    name: "Crochet Christmas Ornament Pattern Bundle PDF",
    seoTitle: "Crochet Christmas Ornament Pattern Bundle PDF | Meemi Art",
    seoDescription:
      "Five easy no-sew crochet Christmas ornaments: bauble, Santa hat, snowflake, heart and spiral tree. Beginner PDF, instant download.",
  },
];

const ARTICLES: ArticleCopy[] = [
  {
    // Held back by the owner on 3 December 2026.
    held: true,
    slug: "how-to-crochet-magic-ring",
    title: "How to Crochet a Magic Ring",
    // No brand: the site template adds " | Meemi Art".
    seoTitle: "How to Crochet a Magic Ring: Step by Step",
    seoDescription:
      "Learn to crochet a magic ring with a photo for every step. A clean start for hats, amigurumi and any round project.",
  },
];

/**
 * Diagrams inserted into an article body. The body is a list of typed blocks
 * (see `lib/content/blocks.ts`); an image block is the same shape the editor
 * saves. The block goes straight after the first diagram that follows the named
 * heading, and a body that already holds the image is left alone, so a re-run
 * changes nothing.
 */
const ARTICLE_IMAGES: {
  slug: string;
  afterHeading: string;
  image: { type: "image"; url: string; alt: string; width: number; height: number };
}[] = [
  {
    slug: "how-to-crochet-magic-ring",
    afterHeading: "How to crochet a magic ring, step by step",
    image: {
      type: "image",
      url: "/learn/crochet-tops/book/magic-ring-steps.webp",
      alt: "Four steps for making a magic ring",
      width: 1200,
      height: 1200,
    },
  },
];

type Block = { type: string; text?: string; url?: string };

function withImage(body: Block[], afterHeading: string, image: Block) {
  if (body.some((block) => block.type === "image" && block.url === image.url)) return null;
  const heading = body.findIndex((block) => block.type === "heading" && block.text === afterHeading);
  if (heading === -1) throw new Error(`Heading not found: ${afterHeading}`);
  let at = heading;
  for (let i = heading + 1; i < body.length && (body[i].type === "diagram" || body[i].type === "image"); i += 1) at = i;
  return { next: [...body.slice(0, at + 1), image, ...body.slice(at + 1)], at: at + 1 };
}

const apply = process.argv.includes("--apply");
const includeHeld = process.argv.includes("--include-held");
const restoreIndex = process.argv.indexOf("--restore");
// `--only slug[,slug]` limits a run to those rows, so approved changes can go
// out without the ones still under review.
const onlyIndex = process.argv.indexOf("--only");
const only = onlyIndex === -1 ? null : (process.argv[onlyIndex + 1] ?? "").split(",").filter(Boolean);

type Values = Record<string, unknown>;
type Change = { table: "product" | "article"; slug: string; before: Values; after: Values };

function diff(current: Record<string, string | null>, wanted: Record<string, string>) {
  const before: Values = {};
  const after: Values = {};
  for (const [key, value] of Object.entries(wanted)) {
    if (current[key] !== value) {
      before[key] = current[key];
      after[key] = value;
    }
  }
  return { before, after };
}

async function plan(): Promise<{ changes: Change[]; missing: string[] }> {
  const changes: Change[] = [];
  const missing: string[] = [];

  for (const { slug, held, ...wanted } of PRODUCTS) {
    if (held && !includeHeld) {
      console.log(`HELD (skipped): product ${slug}`);
      continue;
    }
    const row = await prisma.product.findUnique({
      where: { slug },
      select: { name: true, seoTitle: true, seoDescription: true },
    });
    if (!row) {
      missing.push(`product ${slug}`);
      continue;
    }
    const { before, after } = diff(row, wanted);
    if (Object.keys(after).length) changes.push({ table: "product", slug, before, after });
  }

  for (const { slug, held, ...wanted } of ARTICLES) {
    if (held && !includeHeld) {
      console.log(`HELD (skipped): article ${slug}`);
      continue;
    }
    const row = await prisma.article.findUnique({
      where: { slug },
      select: { title: true, seoTitle: true, seoDescription: true },
    });
    if (!row) {
      missing.push(`article ${slug}`);
      continue;
    }
    const { before, after } = diff(row, wanted);
    if (Object.keys(after).length) changes.push({ table: "article", slug, before, after });
  }

  for (const { slug, afterHeading, image } of ARTICLE_IMAGES) {
    const row = await prisma.article.findUnique({ where: { slug }, select: { body: true } });
    if (!row) {
      missing.push(`article ${slug}`);
      continue;
    }
    const result = withImage(row.body as Block[], afterHeading, image);
    if (result) {
      changes.push({ table: "article", slug, before: { body: row.body }, after: { body: result.next } });
    }
  }

  return { changes, missing };
}

async function write(table: Change["table"], slug: string, data: Values) {
  // `undefined` would mean "leave alone" to Prisma; every value here is a real
  // string or an intentional null from a restore.
  if (table === "product") await prisma.product.update({ where: { slug }, data: data as never });
  else await prisma.article.update({ where: { slug }, data: data as never });
}

async function restore(file: string) {
  const saved = JSON.parse(readFileSync(file, "utf8")) as { changes: Change[] };
  for (const change of saved.changes) {
    await write(change.table, change.slug, change.before);
    console.log(`restored ${change.table} ${change.slug}`);
  }
}

async function main() {
  if (restoreIndex !== -1) {
    const file = process.argv[restoreIndex + 1];
    if (!file) throw new Error("--restore needs the path of a backup file.");
    await restore(file);
    return;
  }

  const planned = await plan();
  const changes = only ? planned.changes.filter((change) => only.includes(change.slug)) : planned.changes;
  const missing = planned.missing;
  if (only) console.log(`Limited to: ${only.join(", ")}`);

  for (const slug of missing) console.log(`NOT FOUND (skipped): ${slug}`);
  if (changes.length === 0) console.log("Nothing to change: every value already matches.");

  for (const change of changes) {
    console.log(`\n${change.table} ${change.slug}`);
    for (const key of Object.keys(change.after)) {
      console.log(`  ${key}`);
      if (key === "body") {
        // The body is long: show what is added, and where, not the whole thing.
        const before = change.before.body as Block[];
        const after = change.after.body as Block[];
        const inserted = after.findIndex((block, i) => JSON.stringify(block) !== JSON.stringify(before[i]));
        console.log(`    blocks: ${before.length} -> ${after.length}`);
        console.log(`    inserted at block ${inserted}: ${JSON.stringify(after[inserted])}`);
        console.log(`    before it: ${JSON.stringify(after[inserted - 1])}`);
        console.log(`    after it:  ${JSON.stringify(after[inserted + 1]).slice(0, 160)}`);
        continue;
      }
      console.log(`    now:  ${JSON.stringify(change.before[key])}`);
      console.log(`    new:  ${JSON.stringify(change.after[key])}`);
    }
  }

  if (!apply) {
    console.log("\nDry run. Nothing was written. Re-run with --apply to write these changes.");
    return;
  }
  if (changes.length === 0) return;

  const dir = path.resolve(".seo-backups");
  mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `seo-phase1-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(file, JSON.stringify({ changes }, null, 2));
  console.log(`\nBackup written: ${file}`);

  for (const change of changes) {
    await write(change.table, change.slug, change.after);
    console.log(`updated ${change.table} ${change.slug}`);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
