import { ArticleBody, renderInlineContent } from "@/components/insights/article-body";
import { ArticleJsonLd } from "@/components/insights/article-json-ld";
import { FooterSection } from "@/components/layout/sections/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { InsightArticle } from "@/lib/insights/types";
import { getRelatedInsights } from "@/lib/insights/utils";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { getLocalizedInsight } from "@/lib/i18n/insights";
import { INSIGHTS_UI, formatInsightDateLocalized } from "@/lib/i18n/insights/ui";
import { cn } from "@/lib/utils";
import { ArrowLeft, Calendar, ExternalLink, User } from "lucide-react";
import Link from "next/link";
import { readingActivityPing } from "@/lib/reading-activity";

interface InsightArticlePageProps {
  article: InsightArticle;
  locale?: Locale;
}

export function InsightArticlePage({ article, locale = "en" }: InsightArticlePageProps) {
  const ui = INSIGHTS_UI[locale];
  const isUrdu = locale === "ur";
  const lp = (path: string) => localizePath(path, locale);
  const related = getRelatedInsights(article.slug)
    .map((item) => getLocalizedInsight(item.slug, locale))
    .filter((item): item is InsightArticle => Boolean(item));

  return (
    <>
      <ArticleJsonLd article={article} locale={locale} />
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-3xl">
          <Button asChild variant="ghost" className="mb-8 -ms-2">
            <Link href={lp("/insights")}>
              <ArrowLeft className="me-2 size-4 rtl:rotate-180" aria-hidden="true" />
              {ui.back}
            </Link>
          </Button>

          <header className="mb-10 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="outline">{ui.categories[article.category]}</Badge>
              {article.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs" dir="ltr">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1
              className={cn(
                "text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl",
                isUrdu ? "!leading-[1.8]" : "leading-tight"
              )}
            >
              {article.title}
            </h1>

            <p className="text-lg text-muted-foreground md:text-xl">
              {article.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <User className="size-4" aria-hidden="true" />
                {ui.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="size-4" aria-hidden="true" />
                <time dateTime={article.publishedAt}>
                  {formatInsightDateLocalized(article.publishedAt, locale)}
                </time>
              </span>
            </div>

            <aside className="rounded-xl border border-primary/20 bg-primary/5 p-5 text-base text-foreground md:text-lg">
              <p className="font-medium text-primary">{ui.quickAnswer}</p>
              <p className="mt-2 leading-relaxed">{article.directAnswer}</p>
            </aside>
          </header>

          <ArticleBody sections={article.sections} locale={locale} />

          {article.externalSources && article.externalSources.length > 0 && (
            <section className="mt-12 border-t border-border pt-10">
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                {ui.sources}
              </h2>
              <ul className="space-y-2">
                {article.externalSources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener"
                      referrerPolicy="strict-origin"
                      ping={readingActivityPing(source.url)}
                      lang={locale === "en" ? undefined : "en"}
                      dir={locale === "en" ? undefined : "ltr"}
                      className="inline-flex items-center gap-1.5 text-primary underline underline-offset-4 hover:text-primary/80"
                    >
                      {source.title}
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {article.faq && article.faq.length > 0 && (
            <section className="mt-12 border-t border-border pt-10">
              <h2 className="mb-6 text-2xl font-bold text-foreground">
                {ui.faqTitle}
              </h2>
              <div className="space-y-6">
                {article.faq.map((item) => (
                  <div key={item.question}>
                    <h3 className="text-lg font-semibold text-foreground">
                      {item.question}
                    </h3>
                    <p className="mt-2 text-muted-foreground">{renderInlineContent(item.answer, locale)}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {ui.translationNote && (
            <p className="mt-10 text-sm text-muted-foreground">{ui.translationNote}</p>
          )}

          <section className="mt-12 rounded-2xl border border-secondary bg-card p-8 text-center">
            <h2 className="text-2xl font-bold">{ui.ctaTitle}</h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">{ui.ctaText}</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild>
                <Link href={lp("/courses")}>{ui.exploreCourses}</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href={lp("/admission")}>{ui.apply}</Link>
              </Button>
            </div>
          </section>
        </div>

        {related.length > 0 && (
          <section className="mx-auto mt-16 max-w-5xl border-t border-border pt-16">
            <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">
              {ui.related}
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((relatedArticle) => (
                <Card key={relatedArticle.slug} className="flex flex-col">
                  <CardHeader>
                    <Badge variant="outline" className="mb-2 w-fit text-xs">
                      {ui.categories[relatedArticle.category]}
                    </Badge>
                    <CardTitle className={cn("text-lg", isUrdu ? "leading-[1.9]" : "line-clamp-2 leading-snug")}>
                      <Link
                        href={lp(`/insights/${relatedArticle.slug}`)}
                        className="hover:text-primary"
                      >
                        {relatedArticle.title}
                      </Link>
                    </CardTitle>
                    <CardDescription className={cn(!isUrdu && "line-clamp-3")}>
                      {relatedArticle.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <Link
                      href={lp(`/insights/${relatedArticle.slug}`)}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      {ui.readArticle}
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        <FooterSection locale={locale} />
      </div>
    </>
  );
}
