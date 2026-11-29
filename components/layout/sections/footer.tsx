import { BrandLogo } from "@/components/brand/brand-logo";
import { ACADEMY_LOGIN_URL } from "@/lib/academy";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { LOCALE_META, LOCALES, localizePath, type Locale } from "@/lib/i18n/config";
import { CHROME_COPY, SITE_COPY, type ChromeCopy } from "@/lib/i18n/content";
import { localizeHref } from "@/lib/i18n/links";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

const quickLinks: { href: string; key: keyof ChromeCopy["links"] }[] = [
  { href: "/courses", key: "courses" },
  { href: "/admission", key: "admission" },
  { href: "/help", key: "help" },
  { href: "/help/students", key: "studentGuide" },
  { href: "/payment-methods", key: "payment" },
  { href: "/womens-empowerment", key: "womensEmpowerment" },
  { href: ACADEMY_LOGIN_URL, key: "academy" },
  { href: "/insights", key: "insights" },
  { href: "/privacy", key: "privacy" },
  { href: "/ai-agents", key: "agents" },
  { href: "/terms", key: "terms" },
  { href: "/refund-policy", key: "refund" },
  { href: "/#contact", key: "contact" },
  { href: "/#faq", key: "faq" },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/pakishinstitute/",
    label: "Facebook",
  },
];

export const FooterSection = ({ locale = "en" }: { locale?: Locale }) => {
  const copy = SITE_COPY[locale].footer;
  const chrome = CHROME_COPY[locale];
  const isLocalized = locale !== "en";
  return (
    <footer
      id="footer"
      lang={isLocalized ? LOCALE_META[locale].htmlLang : undefined}
      dir={isLocalized ? LOCALE_META[locale].dir : undefined}
      className={cn("mt-8 w-full border-t border-border bg-secondary/60 py-14 sm:py-16", locale === "ur" && "font-urdu")}
    >
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-8">
          <div className="sm:col-span-2">
            <BrandLogo href="/" imageClassName="h-12" />
            <p
              lang={LOCALE_META[locale].htmlLang}
              dir={LOCALE_META[locale].dir}
              className={locale === "ur" ? "font-urdu mt-4 max-w-sm text-muted-foreground" : "mt-4 max-w-sm text-muted-foreground"}
            >
              {copy.tagline}
            </p>
            <nav aria-label={chrome.languageNav} className="mt-4 flex flex-wrap gap-3 text-sm">
              {LOCALES.map((option) => (
                <Link
                  key={option}
                  href={localizePath("/", option)}
                  hrefLang={LOCALE_META[option].hreflang}
                  lang={LOCALE_META[option].htmlLang}
                  className={option === "ur" ? "font-urdu text-link underline-offset-4 hover:underline" : "text-link underline-offset-4 hover:underline"}
                >
                  {LOCALE_META[option].label}
                </Link>
              ))}
            </nav>
            {locale !== "en" && (
              <p lang={LOCALE_META[locale].htmlLang} dir={LOCALE_META[locale].dir} className={locale === "ur" ? "font-urdu mt-3 text-xs text-muted-foreground" : "mt-3 text-xs text-muted-foreground"}>
                {copy.legalNote}
              </p>
            )}
            <div className="mt-6">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {chrome.authorizedPartner}
              </p>
              <a
                href="https://pakish.net"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl border border-secondary bg-secondary/30 px-4 py-2.5 opacity-80 transition-opacity hover:opacity-100"
                aria-label={`${chrome.infrastructurePartner} — Pakish.NET`}
              >
                <Image
                  src="/sponsors/pakish-net.svg"
                  alt="Pakish.NET"
                  width={100}
                  height={28}
                  className="h-7 w-auto"
                />
                <Badge variant="outline" className="text-xs font-normal">
                  {chrome.infrastructurePartner}
                </Badge>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg">{chrome.quickLinks}</h3>
            {quickLinks.map(({ href, key }) => (
              <Link
                key={href}
                href={localizeHref(href, locale)}
                className="opacity-60 hover:opacity-100 transition-opacity"
              >
                {chrome.links[key]}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg">{chrome.contact}</h3>
            <a
              href="mailto:admin@pakish.org"
              className="opacity-60 hover:opacity-100 transition-opacity"
              dir="ltr"
            >
              admin@pakish.org
            </a>
            <a
              href="https://wa.me/923008222456"
              className="opacity-60 hover:opacity-100 transition-opacity"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
            >
              +92 300 8222456
            </a>
            <div className="pt-2">
              <h3 className="font-bold text-lg mb-2">{chrome.social}</h3>
              {socialLinks.map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="block opacity-60 hover:opacity-100 transition-opacity"
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-6" />
        <section>
          <h3>
            &copy; {new Date().getFullYear()} <span dir="ltr">Pakish.ORG</span>. {chrome.rights}
          </h3>
        </section>
      </div>
    </footer>
  );
};
