/**
 * Locale configuration. English stays at the root (no prefix) to protect
 * existing rankings; Roman Urdu lives under /roman-urdu and Urdu (Nastaliq,
 * right-to-left) under /ur.
 */

import { getCourseSlugs } from "@/lib/courses";
import { insightArticles } from "@/lib/insights/articles";

export type Locale = "en" | "rur" | "ur";

export const LOCALES: Locale[] = ["en", "rur", "ur"];

export const LOCALE_META: Record<
  Locale,
  { prefix: string; hreflang: string; htmlLang: string; dir: "ltr" | "rtl"; label: string; ogLocale: string }
> = {
  en: { prefix: "", hreflang: "en-PK", htmlLang: "en", dir: "ltr", label: "English", ogLocale: "en_PK" },
  rur: { prefix: "/roman-urdu", hreflang: "ur-Latn-PK", htmlLang: "ur-Latn", dir: "ltr", label: "Roman Urdu", ogLocale: "ur_PK" },
  ur: { prefix: "/ur", hreflang: "ur-PK", htmlLang: "ur", dir: "rtl", label: "اردو", ogLocale: "ur_PK" },
};

const SITE = "https://pakish.org";

/** Base (English) paths that exist in every language. */
export function getLocalizedBasePaths(): string[] {
  return [
    "/",
    "/courses",
    ...getCourseSlugs().map((slug) => `/courses/${slug}`),
    "/course-fees",
    "/campus/gulshan-e-iqbal",
    "/admission",
    "/workshops",
    "/womens-empowerment",
    "/help",
    "/terms",
    "/refund-policy",
    "/payment-methods",
    "/insights",
    ...insightArticles.map((article) => `/insights/${article.slug}`),
  ];
}

export function isLocalizedBasePath(basePath: string): boolean {
  return getLocalizedBasePaths().includes(basePath);
}

export function localizePath(basePath: string, locale: Locale): string {
  const prefix = LOCALE_META[locale].prefix;
  if (!prefix) return basePath;
  return basePath === "/" ? prefix : `${prefix}${basePath}`;
}

/** Split a pathname into locale + English base path. */
export function parseLocalePath(pathname: string): { locale: Locale; basePath: string } {
  for (const locale of ["rur", "ur"] as const) {
    const prefix = LOCALE_META[locale].prefix;
    if (pathname === prefix) return { locale, basePath: "/" };
    if (pathname.startsWith(`${prefix}/`)) return { locale, basePath: pathname.slice(prefix.length) };
  }
  return { locale: "en", basePath: pathname || "/" };
}

/** hreflang alternates for a base path that exists in all locales. */
export function languageAlternates(basePath: string) {
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) {
    languages[LOCALE_META[locale].hreflang] = `${SITE}${localizePath(basePath, locale) === "/" ? "" : localizePath(basePath, locale)}`;
  }
  languages["x-default"] = `${SITE}${basePath === "/" ? "" : basePath}`;
  return languages;
}

export function absoluteLocalized(basePath: string, locale: Locale) {
  const path = localizePath(basePath, locale);
  return `${SITE}${path === "/" ? "" : path}`;
}
