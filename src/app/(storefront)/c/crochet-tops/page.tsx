import { CrochetTopHubPage } from "@/components/content/crochet-top-guide";
import { CROCHET_TOP_HUB } from "@/lib/content/crochet-top-guides";
import { crochetTopMetadata } from "@/lib/content/crochet-top-seo";

// A static route, so it takes precedence over the database-driven /c/[category].
// Draft until the owner approves it: noindex, and not in the sitemap.
export const metadata = crochetTopMetadata(CROCHET_TOP_HUB);

export default function Page() {
  return <CrochetTopHubPage hub={CROCHET_TOP_HUB} />;
}
