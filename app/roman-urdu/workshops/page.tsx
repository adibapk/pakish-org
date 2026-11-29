import { LocalizedWorkshopsPage } from "@/components/i18n/localized-extra";
import { FooterSection } from "@/components/layout/sections/footer";
import { WORKSHOP_COPY } from "@/lib/i18n/workshops";
import { localizedMetadata } from "@/lib/i18n/metadata";

export const dynamic = "force-dynamic";

const copy = WORKSHOP_COPY.rur;

export const metadata = localizedMetadata({ locale: "rur", basePath: "/workshops", title: copy.metaTitle, description: copy.metaDescription });

export default function Page() {
  return (
    <>
      <LocalizedWorkshopsPage locale="rur" />
      <FooterSection locale="rur" />
    </>
  );
}
