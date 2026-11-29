import { FooterSection } from "@/components/layout/sections/footer";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LOCALE_META, absoluteLocalized, localizePath, type Locale } from "@/lib/i18n/config";
import { getLocalizedInsights } from "@/lib/i18n/insights";
import { INSIGHTS_UI, formatInsightDateLocalized } from "@/lib/i18n/insights/ui";
import { cn } from "@/lib/utils";
import { Calendar } from "lucide-react";
import Link from "next/link";

/** CollectionPage + BreadcrumbList JSON-LD for the Insights index in any language. */
export function InsightsIndexJsonLd({ locale = "en" }: { locale?: Locale }) {
  const ui = INSIGHTS_UI[locale];
  const articles = getLocalizedInsights(locale);
  const url = absoluteLocalized("/insights", locale);
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: ui.indexH1,
      description: ui.indexMetaDescription,
      url,
      inLanguage: LOCALE_META[locale].hreflang,
      publisher: { "@type": "Organization", name: "Pakish.ORG", url: "https://pakish.org" },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: articles.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteLocalized(`/insights/${article.slug}`, locale),
          name: article.title,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ui.home, item: absoluteLocalized("/", locale) },
        { "@type": "ListItem", position: 2, name: ui.indexBreadcrumb, item: url },
      ],
    },
  ];
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
  );
}

export function InsightsIndexContent({ locale = "en" }: { locale?: Locale }) {
  const ui = INSIGHTS_UI[locale];
  const isUrdu = locale === "ur";
  const articles = getLocalizedInsights(locale);

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12">
      <section className="mx-auto max-w-3xl py-12 text-center md:py-20">
        <Badge variant="outline" className="mb-4 py-2 text-sm">
          {ui.indexBadge}
        </Badge>
        <h1
          className={cn(
            "text-3xl font-bold sm:text-4xl md:text-5xl",
            isUrdu ? "!leading-[1.8]" : "leading-tight"
          )}
        >
          {ui.indexH1}
        </h1>
        <p className="mt-6 text-lg text-muted-foreground md:text-xl">
          {ui.indexIntro}
        </p>
      </section>

      <section className="mx-auto max-w-5xl pb-16">
        <div className="grid gap-8 md:grid-cols-2">
          {articles.map((article) => {
            const href = localizePath(`/insights/${article.slug}`, locale);
            return (
              <Card key={article.slug} className="flex flex-col">
                <CardHeader>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {ui.categories[article.category]}
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="size-3" aria-hidden="true" />
                      <time dateTime={article.publishedAt}>
                        {formatInsightDateLocalized(article.publishedAt, locale)}
                      </time>
                    </span>
                  </div>
                  <CardTitle className={cn("text-xl", isUrdu ? "leading-[1.9]" : "leading-snug")}>
                    <Link href={href} className="hover:text-primary">
                      {article.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className={cn("text-base", !isUrdu && "line-clamp-3")}>
                    {article.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <Link href={href} className="text-sm font-medium text-primary hover:underline">
                    {ui.readInsight}
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <FooterSection locale={locale} />
    </div>
  );
}
