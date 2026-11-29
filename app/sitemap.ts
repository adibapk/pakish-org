import { SITE_URL, STATIC_ROUTES } from "@/lib/seo";
import { getAllCourses } from "@/lib/courses";
import { getAllInsights } from "@/lib/insights/utils";
import {
  absoluteLocalized,
  getLocalizedBasePaths,
  isLocalizedBasePath,
  languageAlternates,
} from "@/lib/i18n/config";
import type { MetadataRoute } from "next";

const LOCALIZED_UPDATED = new Date("2026-11-29");

export default function sitemap(): MetadataRoute.Sitemap {
  const withAlternates = (path: string) =>
    isLocalizedBasePath(path) ? { alternates: { languages: languageAlternates(path) } } : {};

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(
    ({ path, updatedAt, changeFrequency, priority }) => ({
      url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
      lastModified: new Date(updatedAt),
      changeFrequency,
      priority,
      ...withAlternates(path),
    })
  );

  const courseEntries: MetadataRoute.Sitemap = getAllCourses().map((course) => ({
    url: `${SITE_URL}/courses/${course.slug}`,
    lastModified: new Date(course.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
    ...withAlternates(`/courses/${course.slug}`),
  }));

  // Roman Urdu (/roman-urdu) and Urdu (/ur) versions of every localized page.
  const localizedEntries: MetadataRoute.Sitemap = (["rur", "ur"] as const).flatMap((locale) =>
    getLocalizedBasePaths().map((path) => ({
      url: absoluteLocalized(path, locale),
      lastModified: LOCALIZED_UPDATED,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 0.9 : 0.7,
      alternates: { languages: languageAlternates(path) },
    }))
  );

  const insightEntries: MetadataRoute.Sitemap = getAllInsights().map((article) => ({
    url: `${SITE_URL}/insights/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "monthly",
    priority: 0.7,
    ...withAlternates(`/insights/${article.slug}`),
  }));

  return [...staticEntries, ...courseEntries, ...localizedEntries, ...insightEntries];
}
