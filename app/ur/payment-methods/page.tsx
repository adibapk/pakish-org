import { LocaleShell } from "@/components/i18n/localized-pages";
import { FooterSection } from "@/components/layout/sections/footer";
import { PaymentMethodsContent } from "@/components/payment/payment-methods-content";
import { absoluteLocalized } from "@/lib/i18n/config";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { PAYMENT_COPY } from "@/lib/i18n/payment";
import { ogImagePath } from "@/lib/og";

const copy = PAYMENT_COPY.ur;

export const metadata = localizedMetadata({
  locale: "ur",
  basePath: "/payment-methods",
  title: copy.metaTitle,
  description: copy.metaDescription,
  image: ogImagePath("payment-methods"),
});

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: copy.home, item: absoluteLocalized("/", "ur") },
    { "@type": "ListItem", position: 2, name: copy.breadcrumb, item: absoluteLocalized("/payment-methods", "ur") },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <LocaleShell locale="ur">
        <PaymentMethodsContent locale="ur" />
      </LocaleShell>
      <FooterSection locale="ur" />
    </>
  );
}
