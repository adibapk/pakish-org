import { LocalizedCoursesPage } from "@/components/i18n/localized-pages";
import { FooterSection } from "@/components/layout/sections/footer";
import { SITE_COPY } from "@/lib/i18n/content";
import { localizedMetadata } from "@/lib/i18n/metadata";

const copy = SITE_COPY.ur;

export const metadata = localizedMetadata({ locale: "ur", basePath: "/courses", title: copy.meta.coursesTitle, description: copy.meta.coursesDescription });

export default function Page() {
  return (
    <>
      <LocalizedCoursesPage locale="ur" />
      <FooterSection locale="ur" />
    </>
  );
}
