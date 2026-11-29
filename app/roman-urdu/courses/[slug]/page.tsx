import { LocalizedCoursePage } from "@/components/i18n/localized-pages";
import { FooterSection } from "@/components/layout/sections/footer";
import { getCourseBySlug, getCourseSlugs } from "@/lib/courses";
import type { CourseSlug } from "@/lib/courses/types";
import { getCourseTranslation } from "@/lib/i18n/courses";
import { localizedMetadata } from "@/lib/i18n/metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCourseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};
  const tr = getCourseTranslation("rur", course.slug);
  return localizedMetadata({
    locale: "rur",
    basePath: `/courses/${course.slug}`,
    title: `${tr.title} | Pakish Institute`,
    description: tr.summary,
    image: course.seo.ogImage ?? "/og/home.png",
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getCourseBySlug(slug)) notFound();
  return (
    <>
      <LocalizedCoursePage locale="rur" slug={slug as CourseSlug} />
      <FooterSection locale="rur" />
    </>
  );
}
