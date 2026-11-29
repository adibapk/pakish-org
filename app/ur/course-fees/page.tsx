import { LocalizedFeesPage } from "@/components/i18n/localized-pages";
import { FooterSection } from "@/components/layout/sections/footer";
import { SITE_COPY } from "@/lib/i18n/content";
import { localizedMetadata } from "@/lib/i18n/metadata";

const copy = SITE_COPY.ur;

export const metadata = localizedMetadata({ locale: "ur", basePath: "/course-fees", title: copy.fees.metaTitle, description: copy.fees.intro.slice(0, 155) });

export default function Page() {
  return (
    <>
      <LocalizedFeesPage locale="ur" />
      <FooterSection locale="ur" />
    </>
  );
}
