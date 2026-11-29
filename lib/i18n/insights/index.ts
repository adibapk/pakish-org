import { getAllInsights, getInsightBySlug } from "@/lib/insights/utils";
import type { InsightArticle } from "@/lib/insights/types";
import type { Locale } from "../config";
import { domainInfrastructureTranslations } from "./domain-infrastructure-and-women-empowerment";
import { enquiryToInvoiceTranslations } from "./from-customer-enquiry-to-invoice";
import { genAiRoadmapTranslations } from "./generative-ai-skills-roadmap-women-pakistan";
import { websiteHandoverTranslations } from "./how-to-hand-over-a-client-website";
import { jehanAraTranslations } from "./jehan-ara-nest-io-women-in-pakistani-tech";
import { freelancingGuideTranslations } from "./pakistani-women-wfh-it-freelancing-career-guide";
import { qatarDomainEligibilityTranslations } from "./qatar-domain-eligibility-before-launch";
import { sairaOsamaTranslations } from "./saira-osama-ai-stroke-care-cerebrocure";
import { sehatKahaniTranslations } from "./sehat-kahani-women-led-healthtech-series-a";
import type { InsightTranslationSet } from "./types";

/** Roman Urdu and Urdu translations, keyed by English article slug. */
export const INSIGHT_TRANSLATIONS: Record<string, InsightTranslationSet> = {
  "sehat-kahani-women-led-healthtech-series-a": sehatKahaniTranslations,
  "jehan-ara-nest-io-women-in-pakistani-tech": jehanAraTranslations,
  "saira-osama-ai-stroke-care-cerebrocure": sairaOsamaTranslations,
  "pakistani-women-wfh-it-freelancing-career-guide": freelancingGuideTranslations,
  "generative-ai-skills-roadmap-women-pakistan": genAiRoadmapTranslations,
  "domain-infrastructure-and-women-empowerment": domainInfrastructureTranslations,
  "how-to-hand-over-a-client-website": websiteHandoverTranslations,
  "from-customer-enquiry-to-invoice": enquiryToInvoiceTranslations,
  "qatar-domain-eligibility-before-launch": qatarDomainEligibilityTranslations,
};

/** English article merged with its translation (dates, tags, sources stay English). */
export function getLocalizedInsight(slug: string, locale: Locale): InsightArticle | undefined {
  const article = getInsightBySlug(slug);
  if (!article) return undefined;
  if (locale === "en") return article;
  const tr = INSIGHT_TRANSLATIONS[slug]?.[locale];
  if (!tr) return undefined;
  return { ...article, ...tr };
}

export function getLocalizedInsights(locale: Locale): InsightArticle[] {
  return getAllInsights()
    .map((article) => getLocalizedInsight(article.slug, locale))
    .filter((article): article is InsightArticle => Boolean(article));
}

export function getTranslatedInsightSlugs(): string[] {
  return getAllInsights()
    .map((article) => article.slug)
    .filter((slug) => Boolean(INSIGHT_TRANSLATIONS[slug]));
}
