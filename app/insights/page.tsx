import { InsightsIndexContent, InsightsIndexJsonLd } from "@/components/insights/insights-index-content";
import {
  INSIGHTS_INDEX_DESCRIPTION,
  INSIGHTS_INDEX_TITLE,
} from "@/lib/insights/site";
import { createPageMetadata } from "@/lib/seo";
import { ogImagePath } from "@/lib/og";

export const metadata = createPageMetadata({
  title: INSIGHTS_INDEX_TITLE,
  description: INSIGHTS_INDEX_DESCRIPTION,
  path: "/insights",
  image: ogImagePath("insights"),
  absoluteTitle: true,
  keywords: [
    "women in tech Pakistan",
    "Pakistani women in technology",
    "AI careers for women Pakistan",
    "freelancing guides Pakistan",
  ],
});

export default function InsightsPage() {
  return (
    <>
      <InsightsIndexJsonLd />
      <InsightsIndexContent />
    </>
  );
}
