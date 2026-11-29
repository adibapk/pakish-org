import { LocalizedCampusPage } from "@/components/i18n/localized-pages";
import { FooterSection } from "@/components/layout/sections/footer";
import { SITE_COPY } from "@/lib/i18n/content";
import { localizedMetadata } from "@/lib/i18n/metadata";

const copy = SITE_COPY.rur;

export const metadata = localizedMetadata({ locale: "rur", basePath: "/campus/gulshan-e-iqbal", title: copy.campus.metaTitle, description: copy.campus.intro, image: "/og/campus-gulshan-e-iqbal.png" });

export default function Page() {
  return (
    <>
      <LocalizedCampusPage locale="rur" />
      <FooterSection locale="rur" />
    </>
  );
}
