import { LocalizedRefundPage } from "@/components/i18n/localized-extra";
import { FooterSection } from "@/components/layout/sections/footer";
import { REFUND_COPY } from "@/lib/i18n/pages";
import { localizedMetadata } from "@/lib/i18n/metadata";

const copy = REFUND_COPY.rur;

export const metadata = localizedMetadata({ locale: "rur", basePath: "/refund-policy", title: copy.metaTitle, description: copy.metaDescription });

export default function Page() {
  return (
    <>
      <LocalizedRefundPage locale="rur" />
      <FooterSection locale="rur" />
    </>
  );
}
