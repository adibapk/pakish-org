import { LocalizedWomensEmpowermentPage } from "@/components/i18n/localized-extra";
import { FooterSection } from "@/components/layout/sections/footer";
import { WE_COPY } from "@/lib/i18n/pages";
import { localizedMetadata } from "@/lib/i18n/metadata";

const copy = WE_COPY.rur;

export const metadata = localizedMetadata({ locale: "rur", basePath: "/womens-empowerment", title: copy.metaTitle, description: copy.metaDescription });

export default function Page() {
  return (
    <>
      <LocalizedWomensEmpowermentPage locale="rur" />
      <FooterSection locale="rur" />
    </>
  );
}
