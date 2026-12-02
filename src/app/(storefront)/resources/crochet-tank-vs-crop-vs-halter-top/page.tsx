import { CrochetTopGuidePage } from "@/components/content/crochet-top-guide";
import { guideBySlug } from "@/lib/content/crochet-top-guides";
import { crochetTopMetadata } from "@/lib/content/crochet-top-seo";

const guide = guideBySlug("crochet-tank-vs-crop-vs-halter-top");

// Draft until the owner approves it: noindex, and not in the sitemap. Release
// is the page's `status` in lib/content/crochet-top-guides.ts.
export const metadata = crochetTopMetadata(guide);

export default function Page() {
  return <CrochetTopGuidePage guide={guide} />;
}
