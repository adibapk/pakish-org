import type { InsightBlock, InsightFaq } from "@/lib/insights/types";

/**
 * A translated Insights article. Block structure (order, types, list item
 * counts) mirrors the English article exactly; facts, numbers, names, dates
 * and links are unchanged. Tags, sources and dates come from the English data.
 */
export interface InsightTranslation {
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  directAnswer: string;
  sections: InsightBlock[];
  faq?: InsightFaq[];
}

export interface InsightTranslationSet {
  rur: InsightTranslation;
  ur: InsightTranslation;
}
