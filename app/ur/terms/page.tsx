import { LocalizedTermsPage } from "@/components/i18n/localized-extra";
import { FooterSection } from "@/components/layout/sections/footer";
import { TERMS_COPY } from "@/lib/i18n/pages";
import { localizedMetadata } from "@/lib/i18n/metadata";

const copy = TERMS_COPY.ur;

export const metadata = localizedMetadata({ locale: "ur", basePath: "/terms", title: copy.metaTitle, description: copy.metaDescription });

export default function Page() {
  return (
    <>
      <LocalizedTermsPage locale="ur" />
      <FooterSection locale="ur" />
    </>
  );
}
