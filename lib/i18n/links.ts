import { isLocalizedBasePath, localizePath, type Locale } from "./config";

/**
 * Point an internal English link at the same page in `locale` when that page
 * exists there. Home-page anchors that only exist in English map to the
 * nearest localized equivalent; anything else stays on the English page.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (locale === "en" || !href.startsWith("/")) return href;
  const [pathAndQuery, hash] = href.split("#");
  const [path, query] = pathAndQuery.split("?");
  const base = path || "/";

  if (base === "/" && hash) {
    if (hash === "courses") return localizePath("/courses", locale);
    if (hash === "contact") return localizePath("/admission", locale);
    if (hash === "faq") return `${localizePath("/", locale)}#faq`;
    return href;
  }

  if (!isLocalizedBasePath(base)) return href;
  return `${localizePath(base, locale)}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
}

/** Plain text for JSON-LD: `[label](url)` → `label`. */
export function stripMarkdownLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
