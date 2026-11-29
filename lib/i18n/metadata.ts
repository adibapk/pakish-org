import type { Metadata } from "next";
import { LOCALE_META, absoluteLocalized, languageAlternates, type Locale } from "./config";

const SITE = "https://pakish.org";

/** Metadata for a page that exists in all three languages. */
export function localizedMetadata({
  locale,
  basePath,
  title,
  description,
  image = "/og/home.png",
}: {
  locale: Locale;
  basePath: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const url = absoluteLocalized(basePath, locale);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageAlternates(basePath) },
    openGraph: {
      title,
      description,
      url,
      siteName: "Pakish Institute",
      locale: LOCALE_META[locale].ogLocale,
      type: "website",
      images: [{ url: `${SITE}${image}`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE}${image}`] },
  };
}
