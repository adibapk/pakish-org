import { LocalizedAdmissionPage } from "@/components/i18n/localized-pages";
import { FooterSection } from "@/components/layout/sections/footer";
import { SITE_COPY } from "@/lib/i18n/content";
import { localizedMetadata } from "@/lib/i18n/metadata";

const copy = SITE_COPY.ur;

export const metadata = localizedMetadata({ locale: "ur", basePath: "/admission", title: copy.admission.metaTitle, description: copy.admission.intro.slice(0, 155), image: "/og/admission.png" });

export default async function Page({ searchParams }: { searchParams?: Promise<{ course?: string; training?: string }> }) {
  const params = await searchParams;
  return (
    <>
      <LocalizedAdmissionPage locale="ur" course={params?.course} training={params?.training} />
      <FooterSection locale="ur" />
    </>
  );
}
