import Link from "next/link";

import Image from "next/image";

import { LearnPage, LearnSection, LearnProse } from "@/components/content/learn-page";
import { ReferenceTable } from "@/components/content/reference-table";
import { RelatedPatterns } from "@/components/content/related-patterns";
import { SUBSTITUTION_CHECKS, YARN_WEIGHTS, hookRangeLabel } from "@/lib/crochet/yarn-weights";
import { learnMetadata } from "@/lib/content/seo";
import { featuredProducts } from "@/lib/queries/content-links";

export const metadata = learnMetadata({
  // Title and description are the SEO copy as supplied, used verbatim. The title
  // is `absolute` because it already ends in the brand — a plain string would
  // have the root template append it a second time. The registry's own
  // description is left alone: the Learn hub uses it as card copy, and a meta
  // description and a card blurb are different jobs.
  title: { absolute: "Crochet Yarn Weights Chart: Lace to Jumbo | Meemi Art" },
  description:
    "Crochet yarn weight chart from lace to jumbo, with the hook sizes each weight suits and how to swap one yarn for another.",
  path: "/resources/yarn-weights",
});

/**
 * The yarn weight guide.
 *
 * The numbered categories are the only standard part, so they lead. The names
 * beside them are regional and are listed as alternatives rather than as
 * authorities, because "aran" and "worsted" are the same shelf in different
 * shops.
 */
export default async function YarnWeightsPage() {
  const patterns = await featuredProducts();

  return (
    <LearnPage
      eyebrow="Reference"
      title="Yarn weights, from lace to jumbo"
      intro="Yarn weight means thickness, not how much the ball weighs — which is the first thing worth clearing up on a yarn aisle. These are the eight standard categories, the names each one goes by, the hooks they suit, and how to swap one yarn for another without ruining a project."
      crumbs={[{ label: "Learn", href: "/learn" }, { label: "Yarn weights" }]}
      contents={[
        "The eight standard weights",
        "What each weight is like to work with",
        "Substituting one yarn for another",
        "Fibre matters as much as thickness",
      ]}
    >
      <LearnSection
        title="The eight standard weights"
        lead="The numbers come from the Craft Yarn Council and appear on many yarn labels inside a small skein symbol. The hook ranges are their crochet recommendations — a starting point, not a rule."
      >
        <Image
          src="/learn/crochet-tops/yarn-weight-chart.png"
          width={1200}
          height={1192}
          alt="Yarn weight chart for crochet: weights 0 to 7 with names, single crochet stitches per 4 inches and recommended hooks"
          sizes="(min-width: 1024px) 480px, 90vw"
          className="h-auto w-full max-w-md rounded-[16px] border border-pl-line"
        />
        <ReferenceTable
          caption="Standard yarn weight categories with names and recommended crochet hook ranges"
          columns={[
            { label: "No.", numeric: true },
            { label: "Category" },
            { label: "Also called" },
            { label: "Hook range", numeric: true },
            { label: "Stitches per 4 in", numeric: true },
            { label: "Typical projects" },
          ]}
        >
          {YARN_WEIGHTS.map((weight) => (
            <tr key={weight.number}>
              <td className="py-2.5 pr-4 font-medium text-foreground tabular-nums">{weight.number}</td>
              <td className="py-2.5 pr-4 text-foreground">{weight.name}</td>
              <td className="text-body py-2.5 pr-4">{weight.alsoCalled.join(", ")}</td>
              <td className="text-body py-2.5 pr-4 tabular-nums">{hookRangeLabel(weight)}</td>
              <td className="text-body py-2.5 pr-4 tabular-nums">{weight.crochetGauge}</td>
              <td className="text-body py-2.5 pr-4">{weight.typicalProjects}</td>
            </tr>
          ))}
        </ReferenceTable>
        <p className="text-body max-w-2xl text-xs leading-relaxed">
          Stitches per 4 inches (10 cm) are single crochet; lace is measured in double crochet (dc).
          Ranges are guidelines.
        </p>
      </LearnSection>

      <LearnSection title="What each weight is like to work with">
        <dl className="divide-y divide-border/70 border-t border-border">
          {YARN_WEIGHTS.map((weight) => (
            <div key={weight.number} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt>
                <span className="text-sm font-medium text-foreground">
                  {weight.number} · {weight.name}
                </span>
                <span className="text-body mt-0.5 block text-xs tabular-nums">{hookRangeLabel(weight)}</span>
              </dt>
              <dd className="text-body text-sm leading-relaxed">{weight.note}</dd>
            </div>
          ))}
        </dl>
        <Image
          src="/learn/crochet-tops/book/yarn-thickness-comparison.webp"
          width={1200}
          height={927}
          alt="Yarn strands from thinner to thicker"
          sizes="(min-width: 1024px) 480px, 90vw"
          className="h-auto w-full max-w-md rounded-[16px] border border-pl-line"
        />
      </LearnSection>

      <LearnSection
        title="Substituting one yarn for another"
        lead="Most patterns can be worked in a different yarn than the one they name. These are the checks worth doing before you start rather than halfway through."
      >
        <ol className="text-body max-w-2xl list-decimal space-y-3 pl-5 text-sm leading-relaxed">
          {SUBSTITUTION_CHECKS.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ol>
        <LearnProse>
          <p>
            Hook sizes for each weight are in the{" "}
            <Link href="/resources/hook-sizes" className="text-brand-700 underline underline-offset-4">
              hook size guide
            </Link>
            , including why the same hook carries three different names.
          </p>
        </LearnProse>
      </LearnSection>

      <LearnSection title="Fibre matters as much as thickness">
        <LearnProse>
          <p>
            Two yarns can share a weight number and behave nothing alike. Cotton
            has almost no stretch, holds its shape and shows stitch definition
            crisply — good for baskets, bags and amigurumi, less forgiving of
            uneven tension. Wool has memory and bounce, blocks into shape, and
            hides small inconsistencies. Acrylic is hard-wearing and machine
            washable, which is often the deciding factor for anything a child
            will handle.
          </p>
          <p>
            For toys, fibre choice is also a safety consideration: a fabric
            tight enough that stuffing cannot escape matters more than the exact
            yarn, and a washable fibre is worth choosing for anything that will
            be slept with.
          </p>
        </LearnProse>
      </LearnSection>

      <RelatedPatterns
        products={patterns}
        heading="Patterns from the shop"
        blurb="Each pattern lists the yarn it was designed for, so you can match it to what you have."
      />
    </LearnPage>
  );
}
