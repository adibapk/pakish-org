import { LocalizedHelpPage } from "@/components/i18n/localized-extra";
import { FooterSection } from "@/components/layout/sections/footer";
import { HELP_COPY } from "@/lib/i18n/pages";
import { localizedMetadata } from "@/lib/i18n/metadata";

const copy = HELP_COPY.rur;

export const metadata = localizedMetadata({ locale: "rur", basePath: "/help", title: copy.metaTitle, description: copy.metaDescription });

export default function Page() {
  return (
    <>
      <LocalizedHelpPage locale="rur" />
      <FooterSection locale="rur" />
    </>
  );
}
