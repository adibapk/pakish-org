"use client";

import { cn } from "@/lib/utils";
import {
  LOCALES,
  LOCALE_META,
  isLocalizedBasePath,
  localizePath,
  parseLocalePath,
  type Locale,
} from "@/lib/i18n/config";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SHORT_LABEL: Record<Locale, string> = { en: "EN", rur: "Roman", ur: "اردو" };

/**
 * Links to the same page in the other languages when it exists there,
 * otherwise to that language's home page. No automatic redirects (SEO-safe).
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const pathname = usePathname() || "/";
  const { locale: current, basePath } = parseLocalePath(pathname);
  const target = (locale: Locale) =>
    isLocalizedBasePath(basePath) ? localizePath(basePath, locale) : localizePath("/", locale);

  return (
    <nav aria-label="Language" className={cn("flex items-center rounded-full border border-border p-0.5", className)}>
      {LOCALES.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={target(locale)}
            hrefLang={LOCALE_META[locale].hreflang}
            lang={LOCALE_META[locale].htmlLang}
            aria-current={active ? "true" : undefined}
            title={LOCALE_META[locale].label}
            className={cn(
              "rounded-full px-2.5 py-1 text-xs font-semibold transition-colors motion-reduce:transition-none",
              locale === "ur" && "font-urdu text-sm leading-none",
              active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"
            )}
          >
            {SHORT_LABEL[locale]}
          </Link>
        );
      })}
    </nav>
  );
}
