import { LocaleShell } from "@/components/i18n/localized-pages";
import { InsightArticlePage } from "@/components/insights/insight-article-page";
import { InsightsIndexContent, InsightsIndexJsonLd } from "@/components/insights/insights-index-content";
import type { Locale } from "@/lib/i18n/config";
import { getLocalizedInsight, getTranslatedInsightSlugs } from "@/lib/i18n/insights";
import { INSIGHTS_UI } from "@/lib/i18n/insights/ui";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { ogImagePath } from "@/lib/og";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type L = Exclude<Locale, "en">;

export function localizedInsightsIndexMetadata(locale: L): Metadata {
  const ui = INSIGHTS_UI[locale];
  return localizedMetadata({
    locale,
    basePath: "/insights",
    title: ui.indexMetaTitle,
    description: ui.indexMetaDescription,
    image: ogImagePath("insights"),
  });
}

export function LocalizedInsightsIndexPage({ locale }: { locale: L }) {
  return (
    <LocaleShell locale={locale}>
      <InsightsIndexJsonLd locale={locale} />
      <InsightsIndexContent locale={locale} />
    </LocaleShell>
  );
}

export function localizedInsightStaticParams() {
  return getTranslatedInsightSlugs().map((slug) => ({ slug }));
}

export function localizedInsightMetadata(locale: L, slug: string): Metadata {
  const article = getLocalizedInsight(slug, locale);
  if (!article) return { robots: { index: false, follow: false } };
  return localizedMetadata({
    locale,
    basePath: `/insights/${article.slug}`,
    title: article.seoTitle,
    description: article.description,
    image: ogImagePath(article.slug),
    article: {
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      tags: article.tags,
    },
  });
}

export function LocalizedInsightPage({ locale, slug }: { locale: L; slug: string }) {
  const article = getLocalizedInsight(slug, locale);
  if (!article) notFound();
  return (
    <LocaleShell locale={locale}>
      <InsightArticlePage article={article} locale={locale} />
    </LocaleShell>
  );
}
