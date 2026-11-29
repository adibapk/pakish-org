import type { InsightArticle } from "@/lib/insights/types";
import { SITE_URL } from "@/lib/insights/site";
import { SITE_LOGO, absoluteUrl } from "@/lib/seo";
import { ogImagePath } from "@/lib/og";
import { LOCALE_META, absoluteLocalized, type Locale } from "@/lib/i18n/config";
import { INSIGHTS_UI } from "@/lib/i18n/insights/ui";
import { stripMarkdownLinks } from "@/lib/i18n/links";

interface ArticleJsonLdProps {
  article: InsightArticle;
  locale?: Locale;
}

export function ArticleJsonLd({ article, locale = "en" }: ArticleJsonLdProps) {
  const ui = INSIGHTS_UI[locale];
  const url = absoluteLocalized(`/insights/${article.slug}`, locale);
  const imageUrl = absoluteUrl(ogImagePath(article.slug));
  const logoUrl = absoluteUrl(SITE_LOGO);
  const inLanguage = LOCALE_META[locale].hreflang;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    inLanguage,
    image: [imageUrl],
    author: {
      "@type": "Organization",
      name: article.author,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Pakish.ORG",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
      },
    },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    keywords: article.tags.join(", "),
    articleSection: ui.categories[article.category],
    ...(locale !== "en" && {
      translationOfWork: { "@type": "Article", "@id": absoluteLocalized(`/insights/${article.slug}`, "en") },
    }),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: ui.home,
        item: absoluteLocalized("/", locale),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: ui.indexBreadcrumb,
        item: absoluteLocalized("/insights", locale),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: url,
      },
    ],
  };

  const faqSchema =
    article.faq && article.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage,
          mainEntity: article.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: stripMarkdownLinks(item.answer),
            },
          })),
        }
      : null;

  const schemas = [articleSchema, breadcrumbSchema, faqSchema].filter(Boolean);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
