import { CourseAdmissionForm } from "@/components/admission/course-admission-form";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SLOGAN_URDU } from "@/components/layout/sections/hero";
import { getAllCourses, getCourseBySlug } from "@/lib/courses";
import type { Course, CourseSlug } from "@/lib/courses/types";
import { COUNSELLING_WHATSAPP_URL, SLOGAN_ENGLISH } from "@/lib/delivery-model";
import { buildCourseInfoWhatsAppUrl } from "@/lib/admission/whatsapp";
import { LOCALE_META, absoluteLocalized, localizePath, type Locale } from "@/lib/i18n/config";
import { SITE_COPY } from "@/lib/i18n/content";
import { getCourseTranslation } from "@/lib/i18n/courses";
import { cn } from "@/lib/utils";
import { MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type L = Exclude<Locale, "en">;

const SITE = "https://pakish.org";

/** Wraps a localized page with the correct language, direction and font. */
export function LocaleShell({ locale, children }: { locale: L; children: ReactNode }) {
  const meta = LOCALE_META[locale];
  return (
    <div lang={meta.htmlLang} dir={meta.dir} className={cn(locale === "ur" && "font-urdu")}>
      {children}
    </div>
  );
}

function feeLabel(course: Course, locale: L) {
  const copy = SITE_COPY[locale].courses;
  return course.pricing.startingAmount
    ? `PKR ${course.pricing.startingAmount.toLocaleString("en-PK")}`
    : copy.customQuote;
}

function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function breadcrumb(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: item.url })),
  };
}

// ---------------------------------------------------------------------------
// Shared sections
// ---------------------------------------------------------------------------

function WaysToLearn({ locale }: { locale: L }) {
  const copy = SITE_COPY[locale].ways;
  const main = copy.formats.filter((format) => format.id !== "campus");
  const campus = copy.formats.find((format) => format.id === "campus")!;
  return (
    <section id="learning-options" className="w-full border-y border-border bg-secondary/50 py-16 sm:py-20">
      <div className="container">
        <h2 className="text-3xl font-bold md:text-4xl">{copy.title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{copy.intro}</p>
        <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-border bg-card">
          {main.map((format) => (
            <article key={format.id} className="grid gap-4 border-b border-border p-6 last:border-b-0 sm:p-8 lg:grid-cols-[0.9fr_1.4fr_auto] lg:items-center lg:gap-10">
              <div>
                <h3 className="text-2xl font-bold">{format.title}</h3>
                <p className="mt-1 font-medium text-primary">{format.bestFor}</p>
              </div>
              <div>
                <p className="text-muted-foreground">{format.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {format.points.map((point) => (
                    <li key={point} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">{point}</li>
                  ))}
                </ul>
              </div>
              <Button asChild variant={format.id === "small-group" ? "default" : "outline"} className="w-full lg:w-auto">
                <Link href={localizedHref(format.href, locale)}>{format.cta}</Link>
              </Button>
            </article>
          ))}
        </div>
        <p className="mt-5 flex items-start gap-2 text-muted-foreground">
          <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
          <span>
            {campus.description}{" "}
            <Link href={localizePath("/campus/gulshan-e-iqbal", locale)} className="font-medium text-link underline underline-offset-4">{campus.cta}</Link>
          </span>
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-[1.25rem] border border-border bg-card p-6 sm:p-8">
            <h3 className="text-xl font-bold">{copy.workspaceTitle}</h3>
            <p className="mt-2 text-muted-foreground">{copy.workspaceText}</p>
            <p className="mt-3 text-sm text-muted-foreground">{copy.gmailNote}</p>
          </div>
          <div className="rounded-[1.25rem] bg-primary p-6 text-primary-foreground sm:p-8">
            <h3 className="text-xl font-bold">{copy.counsellingTitle}</h3>
            <p className="mt-2 opacity-90">{copy.counsellingText}</p>
            <p className="mt-3 text-sm opacity-80">{copy.feeShort} {copy.installments}</p>
            <Button asChild variant="secondary" className="mt-5 font-semibold">
              <a href={COUNSELLING_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="me-2 size-4" aria-hidden="true" />
                {SITE_COPY[locale].hero.counsellingCta}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Admission and campus links stay on the matching language page. */
function localizedHref(href: string, locale: L) {
  const [path, query] = href.split("?");
  const localized = localizePath(path, locale);
  return query ? `${localized}?${query}` : localized;
}

function Steps({ locale }: { locale: L }) {
  const copy = SITE_COPY[locale].steps;
  return (
    <section className="container py-16 sm:py-20">
      <h2 className="text-3xl font-bold md:text-4xl">{copy.title}</h2>
      <ol className="mt-8 grid gap-6 md:grid-cols-4">
        {copy.items.map((item, index) => (
          <li key={item.title} className="border-t-2 border-primary pt-4">
            <span className="text-sm font-semibold text-primary">{index + 1}</span>
            <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
            <p className="mt-1 text-muted-foreground">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Faq({ locale }: { locale: L }) {
  const copy = SITE_COPY[locale];
  return (
    <section id="faq" className="container max-w-3xl py-16 sm:py-20">
      <h2 className="text-3xl font-bold md:text-4xl">{copy.faqTitle}</h2>
      <Accordion type="single" collapsible className="mt-6">
        {copy.faqs.map((faq, index) => (
          <AccordionItem key={faq.question} value={`faq-${index}`}>
            <AccordionTrigger className="text-start">{faq.question}</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function CourseGrid({ locale, courses }: { locale: L; courses: Course[] }) {
  const copy = SITE_COPY[locale].courses;
  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {courses.map((course) => {
        const tr = getCourseTranslation(locale, course.slug);
        return (
          <li key={course.slug} className="flex flex-col rounded-[1.25rem] border border-border bg-card p-6">
            <h3 className="text-xl font-bold">
              <Link href={localizePath(`/courses/${course.slug}`, locale)} className="hover:text-primary">{tr.title}</Link>
            </h3>
            <p className="mt-2 flex-1 text-muted-foreground">{tr.summary}</p>
            <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div><dt className="text-muted-foreground">{copy.duration}</dt><dd className="font-semibold">{tr.duration}</dd></div>
              <div><dt className="text-muted-foreground">{copy.indicativeFee}</dt><dd className="font-semibold" dir="ltr">{feeLabel(course, locale)}</dd></div>
            </dl>
            <Button asChild variant="outline" className="mt-5">
              <Link href={localizePath(`/courses/${course.slug}`, locale)}>{copy.viewCourse}</Link>
            </Button>
          </li>
        );
      })}
    </ul>
  );
}

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

export function LocalizedHomePage({ locale }: { locale: L }) {
  const copy = SITE_COPY[locale];
  const courses = getAllCourses();
  const builds = courses.filter((course) => course.projectExample).slice(0, 5);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: LOCALE_META[locale].hreflang,
    mainEntity: copy.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };
  return (
    <LocaleShell locale={locale}>
      <JsonLd data={[faqLd, { "@context": "https://schema.org", "@type": "WebPage", url: absoluteLocalized("/", locale), name: copy.meta.homeTitle, inLanguage: LOCALE_META[locale].hreflang, isPartOf: { "@id": `${SITE}/#website` }, about: { "@id": `${SITE}/#organization` } }]} />
      <section className="container pb-12 pt-10 md:pb-20 md:pt-16">
        <div className="grid items-start gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{copy.hero.backedBy}</p>
            {locale === "ur" ? (
              <p className="mt-6 text-4xl font-bold !leading-[2] text-foreground sm:text-5xl">
                <span className="haldi-mark">{SLOGAN_URDU}</span>
              </p>
            ) : (
              <p className="font-display mt-6 text-[2.35rem] font-extrabold leading-[1.05] sm:text-5xl xl:text-[4.25rem]">
                <span className="haldi-mark box-decoration-clone">Hum parhatay nahi,</span>
                <br />
                sikhatay hain.
              </p>
            )}
            {locale === "rur" && (
              <p lang="ur" dir="rtl" className="font-urdu mt-5 w-fit text-2xl !leading-[2.3] text-primary sm:text-3xl">{SLOGAN_URDU}</p>
            )}
            {locale === "ur" && <p lang="ur-Latn" dir="ltr" className="mt-2 text-right font-sans text-lg font-semibold text-primary">Hum parhatay nahi, sikhatay hain</p>}
            <p lang="en" dir="ltr" className={cn("mt-1 font-sans text-base text-muted-foreground", locale === "ur" && "text-right")}>{SLOGAN_ENGLISH}</p>
            <h1 className={cn("mt-8 max-w-2xl font-bold", locale === "ur" ? "text-2xl !leading-[2] sm:text-3xl" : "text-2xl leading-snug sm:text-3xl")}>{copy.hero.h1}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{copy.hero.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="font-semibold"><Link href={localizePath("/courses", locale)}>{copy.hero.exploreCourses}</Link></Button>
              <Button asChild size="lg" variant="outline" className="font-semibold">
                <a href={COUNSELLING_WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle className="me-2 size-5" aria-hidden="true" />{copy.hero.counsellingCta}</a>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{copy.hero.reassurance}</p>
          </div>
          <aside aria-labelledby="builds-heading" className="rounded-[1.5rem] border border-border bg-card p-6 sm:p-8">
            <h2 id="builds-heading" className="text-xl font-bold">{copy.hero.buildsTitle}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{copy.hero.buildsSubtitle}</p>
            <ul className="mt-6 divide-y divide-border">
              {builds.map((course) => {
                const tr = getCourseTranslation(locale, course.slug);
                return (
                  <li key={course.slug}>
                    <Link href={localizePath(`/courses/${course.slug}`, locale)} className="group block rounded-md py-4">
                      <span className="block font-semibold text-foreground group-hover:text-primary">{tr.project ?? tr.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{tr.title}{locale === "ur" ? "، " : ", "}{tr.duration}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </section>
      <section className="container py-16 sm:py-20">
        <h2 className="text-3xl font-bold md:text-4xl">{copy.courses.title}</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{copy.courses.intro}</p>
        <div className="mt-8"><CourseGrid locale={locale} courses={courses} /></div>
      </section>
      <WaysToLearn locale={locale} />
      <Steps locale={locale} />
      <Faq locale={locale} />
    </LocaleShell>
  );
}

export function LocalizedCoursesPage({ locale }: { locale: L }) {
  const copy = SITE_COPY[locale];
  const courses = getAllCourses();
  return (
    <LocaleShell locale={locale}>
      <JsonLd data={[
        breadcrumb([{ name: copy.nav.courses, url: absoluteLocalized("/courses", locale) }]),
        { "@context": "https://schema.org", "@type": "ItemList", inLanguage: LOCALE_META[locale].hreflang, itemListElement: courses.map((course, index) => ({ "@type": "ListItem", position: index + 1, url: absoluteLocalized(`/courses/${course.slug}`, locale), name: getCourseTranslation(locale, course.slug).title })) },
      ]} />
      <section className="container py-12 sm:py-16">
        <h1 className="text-3xl font-bold md:text-5xl">{copy.courses.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{copy.courses.intro}</p>
        <div className="mt-10"><CourseGrid locale={locale} courses={courses} /></div>
        <p className="mt-8"><Link href={localizePath("/course-fees", locale)} className="font-medium text-link underline underline-offset-4">{copy.nav.fees}</Link></p>
      </section>
      <WaysToLearn locale={locale} />
    </LocaleShell>
  );
}

export function LocalizedCoursePage({ locale, slug }: { locale: L; slug: CourseSlug }) {
  const course = getCourseBySlug(slug)!;
  const copy = SITE_COPY[locale];
  const tr = getCourseTranslation(locale, slug);
  const url = absoluteLocalized(`/courses/${slug}`, locale);
  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: tr.title,
    alternateName: course.title,
    description: tr.summary,
    url,
    inLanguage: LOCALE_META[locale].hreflang,
    provider: { "@id": `${SITE}/#organization` },
    teaches: tr.outcomes,
    hasCourseInstance: [
      { "@type": "CourseInstance", courseMode: "Online", location: { "@type": "VirtualLocation", url: "https://meet.google.com" } },
      { "@type": "CourseInstance", courseMode: "Onsite", location: { "@type": "Place", name: "Pakish Institute, Gulshan-e-Iqbal", address: { "@type": "PostalAddress", streetAddress: "Main University Road, Gulshan-e-Iqbal", addressLocality: "Karachi", addressRegion: "Sindh", addressCountry: "PK" } } },
    ],
    ...(course.pricing.startingAmount && {
      offers: { "@type": "Offer", category: "Paid", price: course.pricing.startingAmount, priceCurrency: "PKR", url: `${SITE}${localizePath("/admission", locale)}?course=${slug}`, availability: "https://schema.org/InStock" },
    }),
  };
  return (
    <LocaleShell locale={locale}>
      <JsonLd data={[courseLd, breadcrumb([{ name: copy.nav.courses, url: absoluteLocalized("/courses", locale) }, { name: tr.title, url }])]} />
      <article className="container py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link href={localizePath("/courses", locale)} className="hover:text-primary">{copy.nav.courses}</Link>
        </nav>
        <h1 className={cn("mt-3 max-w-3xl font-bold", locale === "ur" ? "text-3xl !leading-[1.9] md:text-4xl" : "text-3xl md:text-5xl")}>{tr.title}</h1>
        <p lang="en" dir="ltr" className="mt-2 font-sans text-sm text-muted-foreground">{course.title}</p>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{tr.summary}</p>
        <dl className="mt-6 flex flex-wrap gap-6">
          <div><dt className="text-sm text-muted-foreground">{copy.courses.duration}</dt><dd className="text-lg font-semibold">{tr.duration}</dd></div>
          <div><dt className="text-sm text-muted-foreground">{copy.courses.indicativeFee}</dt><dd className="text-lg font-semibold" dir="ltr">{feeLabel(course, locale)}</dd></div>
        </dl>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg"><Link href={`${localizePath("/admission", locale)}?course=${slug}`}>{copy.courses.apply}</Link></Button>
          <Button asChild size="lg" variant="outline"><a href={buildCourseInfoWhatsAppUrl(course.title)} target="_blank" rel="noopener noreferrer"><MessageCircle className="me-2 size-5" aria-hidden="true" />{copy.courses.askWhatsApp}</a></Button>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <section>
            <h2 className="text-2xl font-bold">{copy.courses.whatYouLearn}</h2>
            <ul className="mt-4 list-disc space-y-2 ps-6 text-muted-foreground">{tr.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold">{copy.courses.whoFor}</h2>
            <ul className="mt-4 list-disc space-y-2 ps-6 text-muted-foreground">{tr.whoFor.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>

        {tr.project && (
          <section className="mt-12 rounded-[1.25rem] border border-border bg-card p-6">
            <h2 className="text-xl font-bold">{copy.courses.sampleProject}</h2>
            <p className="mt-2 text-lg">{tr.project}</p>
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-bold">{copy.courses.curriculum}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{copy.courses.curriculumNote}</p>
          <ol lang="en" dir="ltr" className="mt-4 grid gap-3 font-sans md:grid-cols-2">
            {course.curriculum.map((module) => (
              <li key={module.id} className="rounded-xl border border-border bg-card p-4">
                <p className="font-semibold">{module.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{module.lessons.map((lesson) => lesson.title).join(" · ")}</p>
              </li>
            ))}
          </ol>
          <h3 className="mt-8 text-lg font-bold">{copy.courses.tools}</h3>
          <p lang="en" dir="ltr" className="mt-2 font-sans text-muted-foreground">{course.tools.join(", ")}</p>
        </section>
        <p className="mt-10"><Link href={`/courses/${slug}`} className="font-medium text-link underline underline-offset-4">{copy.courses.englishVersion}</Link></p>
      </article>
      <WaysToLearn locale={locale} />
    </LocaleShell>
  );
}

export function LocalizedFeesPage({ locale }: { locale: L }) {
  const copy = SITE_COPY[locale];
  return (
    <LocaleShell locale={locale}>
      <JsonLd data={breadcrumb([{ name: copy.fees.title, url: absoluteLocalized("/course-fees", locale) }])} />
      <article className="container max-w-4xl space-y-8 py-12 sm:py-16">
        <h1 className="text-3xl font-bold sm:text-5xl">{copy.fees.title}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">{copy.fees.intro}</p>
        <table className="w-full text-start text-sm sm:text-base">
          <thead><tr className="border-b">{[copy.fees.course, copy.courses.duration, copy.courses.indicativeFee].map((label) => <th key={label} scope="col" className="py-3 pe-2 text-start">{label}</th>)}</tr></thead>
          <tbody>
            {getAllCourses().map((course) => {
              const tr = getCourseTranslation(locale, course.slug);
              return (
                <tr key={course.slug} className="border-b">
                  <th scope="row" className="py-3 pe-2 text-start font-medium"><Link href={localizePath(`/courses/${course.slug}`, locale)} className="text-link underline underline-offset-4">{tr.title}</Link></th>
                  <td className="py-3 pe-2">{tr.duration}</td>
                  <td className="py-3" dir="ltr">{feeLabel(course, locale)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="text-muted-foreground">{copy.fees.groupNote} {copy.ways.installments}</p>
        <div className="flex flex-wrap gap-4">
          <Button asChild><a href={COUNSELLING_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{copy.hero.counsellingCta}</a></Button>
          <Button asChild variant="outline"><Link href={localizePath("/admission", locale)}>{copy.nav.apply}</Link></Button>
        </div>
      </article>
    </LocaleShell>
  );
}

export function LocalizedCampusPage({ locale }: { locale: L }) {
  const copy = SITE_COPY[locale].campus;
  return (
    <LocaleShell locale={locale}>
      <JsonLd data={breadcrumb([{ name: copy.title, url: absoluteLocalized("/campus/gulshan-e-iqbal", locale) }])} />
      <article className="container max-w-3xl space-y-6 py-12 sm:py-16">
        <h1 className={cn("font-bold", locale === "ur" ? "text-3xl !leading-[1.9] md:text-4xl" : "text-3xl md:text-5xl")}>{copy.title}</h1>
        <p className="text-lg text-muted-foreground">{copy.intro}</p>
        {copy.paragraphs.map((paragraph) => <p key={paragraph} className="text-lg">{paragraph}</p>)}
        <p className="flex items-start gap-2 font-medium"><MapPin className="mt-1 size-5 text-primary" aria-hidden="true" />{copy.address}</p>
        <div className="flex flex-wrap gap-4">
          <Button asChild><Link href={`${localizePath("/admission", locale)}?training=in-center`}>{copy.cta}</Link></Button>
          <Button asChild variant="outline"><a href={COUNSELLING_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{SITE_COPY[locale].hero.counsellingCta}</a></Button>
        </div>
      </article>
      <WaysToLearn locale={locale} />
    </LocaleShell>
  );
}

export function LocalizedAdmissionPage({ locale, course, training }: { locale: L; course?: string; training?: string }) {
  const copy = SITE_COPY[locale].admission;
  return (
    <LocaleShell locale={locale}>
      <section className="container py-12 sm:py-16">
        <h1 className="text-3xl font-bold md:text-5xl">{copy.title}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{copy.intro}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[1.25rem] bg-primary p-6 text-primary-foreground">
            <h2 className="text-xl font-bold">{copy.whatsappTitle}</h2>
            <p className="mt-2 opacity-90">{copy.whatsappText}</p>
            <Button asChild variant="secondary" className="mt-4"><a href={COUNSELLING_WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle className="me-2 size-4" aria-hidden="true" />{SITE_COPY[locale].hero.counsellingCta}</a></Button>
          </div>
          <div className="rounded-[1.25rem] border border-border bg-card p-6">
            <h2 className="text-xl font-bold">{copy.formTitle}</h2>
            <p className="mt-2 text-muted-foreground">{copy.formNote}</p>
            <p className="mt-3 text-sm text-muted-foreground">{copy.policyNote}</p>
          </div>
        </div>
      </section>
      <div lang="en" dir="ltr" className="font-sans">
        <CourseAdmissionForm initialCourseSlug={course} initialTraining={training} embedded />
      </div>
    </LocaleShell>
  );
}
