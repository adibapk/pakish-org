import { LocaleShell } from "@/components/i18n/localized-pages";
import { Button } from "@/components/ui/button";
import { WorkshopRegistrationForm } from "@/components/workshops/registration-form";
import { COUNSELLING_WHATSAPP_URL } from "@/lib/delivery-model";
import { LOCALE_META, absoluteLocalized, localizePath, type Locale } from "@/lib/i18n/config";
import { HELP_COPY, REFUND_COPY, TERMS_COPY, WE_COPY, type PolicyCopy } from "@/lib/i18n/pages";
import { WORKSHOP_COPY, formatWorkshopDayLocalized } from "@/lib/i18n/workshops";
import { FEE_SUPPORT_ADMISSION_PATH, WOMENS_EMPOWERMENT_CONTENT } from "@/lib/womens-empowerment";
import {
  formatSessionTime,
  getUpcomingWorkshopDays,
  WORKSHOP_EMAIL,
  WORKSHOP_PHONE,
  WORKSHOP_WHATSAPP,
  workshop,
} from "@/lib/workshops";
import { CalendarDays, Clock, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";

type L = Exclude<Locale, "en">;

function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function breadcrumb(name: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ "@type": "ListItem", position: 1, name, item: url }],
  };
}

export function LocalizedWorkshopsPage({ locale }: { locale: L }) {
  const copy = WORKSHOP_COPY[locale];
  const days = getUpcomingWorkshopDays();
  const url = absoluteLocalized("/workshops", locale);
  const eventLd = {
    "@context": "https://schema.org",
    "@type": "EventSeries",
    name: copy.h1,
    description: copy.intro,
    inLanguage: LOCALE_META[locale].hreflang,
    url,
    isAccessibleForFree: true,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Pakish Institute, Gulshan-e-Iqbal Campus",
      address: { "@type": "PostalAddress", streetAddress: "Main University Road, Gulshan-e-Iqbal", addressLocality: "Karachi", addressCountry: "PK" },
    },
    organizer: { "@id": "https://pakish.org/#organization" },
  };
  return (
    <LocaleShell locale={locale}>
      <JsonLd data={[eventLd, breadcrumb(copy.h1, url)]} />
      <header className="bg-primary text-primary-foreground">
        <div className="container py-12 sm:py-16">
          <p className="mb-4 text-sm font-semibold opacity-80">{copy.eyebrow}</p>
          <h1 className={locale === "ur" ? "max-w-3xl text-3xl font-bold !leading-[1.9] sm:text-4xl" : "max-w-3xl text-4xl font-bold sm:text-5xl"}>{copy.h1}</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed opacity-90 sm:text-lg">{copy.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm opacity-90">
            <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" aria-hidden="true" />{copy.everyWeekend}</span>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" aria-hidden="true" />{copy.venue}</span>
          </div>
          <Button asChild size="lg" variant="secondary" className="mt-7"><Link href="#registration">{copy.registerCta}</Link></Button>
        </div>
      </header>
      <div className="container grid items-start gap-6 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] lg:gap-8">
        <aside aria-labelledby="schedule-heading" className="rounded-2xl border bg-card p-5 sm:p-6">
          <h2 id="schedule-heading" className="text-xl font-bold">{copy.scheduleTitle}</h2>
          <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground"><Clock className="h-4 w-4" aria-hidden="true" />{copy.timingsNote}</p>
          <div className="mt-4 text-sm">
            <p className="font-semibold">{copy.upcomingDates}</p>
            <ul className="mt-1 space-y-1 text-muted-foreground">
              {days.map((date) => <li key={date}><time dateTime={date}>{formatWorkshopDayLocalized(date, locale)}</time></li>)}
            </ul>
          </div>
          <ul className="mt-4 divide-y">
            {workshop.sessions.map((session) => (
              <li key={session.id} className="py-3">
                <p className="text-sm font-semibold text-primary" dir="ltr">{formatSessionTime(session)}</p>
                <p className="mt-1 font-medium">{copy.sessions[session.id] ?? session.title}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 rounded-lg bg-muted px-3 py-3 text-sm leading-relaxed text-muted-foreground">{copy.stayInTouch}</p>
          <div className="mt-5 border-t pt-4 text-sm">
            <p className="font-semibold">{copy.venue}</p>
            <p className="mt-1 text-muted-foreground">{copy.address}</p>
            <a href={WORKSHOP_WHATSAPP} className="mt-3 flex w-fit items-center gap-2 font-medium text-primary hover:underline">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /><span dir="ltr">WhatsApp {WORKSHOP_PHONE}</span>
            </a>
            <a href={`mailto:${WORKSHOP_EMAIL}`} className="mt-2 inline-block text-primary hover:underline">{WORKSHOP_EMAIL}</a>
          </div>
        </aside>
        <WorkshopRegistrationForm dates={days} locale={locale} />
      </div>
      <section aria-labelledby="continue-learning" className="container pb-12">
        <div className="rounded-2xl border bg-card p-6 sm:p-8">
          <h2 id="continue-learning" className="text-2xl font-bold">{copy.continueTitle}</h2>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2">
            <li>
              <Link className="font-medium text-primary underline" href={localizePath("/courses/ai-productivity", locale)}>{copy.continueAi}</Link>
              <p className="mt-1 text-muted-foreground">{copy.continueAiText}</p>
            </li>
            <li>
              <Link className="font-medium text-primary underline" href={localizePath("/courses/business-english-professional-communication", locale)}>{copy.continueEnglish}</Link>
              <p className="mt-1 text-muted-foreground">{copy.continueEnglishText}</p>
            </li>
          </ul>
          <Link className="mt-5 inline-block text-primary underline" href={localizePath("/course-fees", locale)}>{copy.compareFees}</Link>
        </div>
      </section>
    </LocaleShell>
  );
}

export function LocalizedWomensEmpowermentPage({ locale }: { locale: L }) {
  const copy = WE_COPY[locale];
  const url = absoluteLocalized("/womens-empowerment", locale);
  return (
    <LocaleShell locale={locale}>
      <JsonLd data={breadcrumb(copy.h1, url)} />
      <article className="container max-w-4xl space-y-10 py-12 sm:py-16">
        <header className="space-y-4">
          <h1 className={locale === "ur" ? "text-3xl font-bold !leading-[1.9] md:text-4xl" : "text-3xl font-bold md:text-5xl"}>{copy.h1}</h1>
          <p className="text-lg text-muted-foreground">{copy.intro}</p>
        </header>
        <p className="text-lg">{copy.purpose}</p>
        <ul className="grid gap-5 sm:grid-cols-2">
          {copy.activities.map((activity) => (
            <li key={activity.title} className="rounded-[1.25rem] border border-border bg-card p-5">
              <h2 className="text-lg font-bold">{activity.title}</h2>
              <p className="mt-2 text-muted-foreground">{activity.description}</p>
            </li>
          ))}
        </ul>
        <section className="space-y-3">
          <h2 className="text-2xl font-bold">{copy.getInvolved}</h2>
          <Button asChild><Link href={WOMENS_EMPOWERMENT_CONTENT.gatheringInterestPath}>{copy.gatheringCta}</Link></Button>
        </section>
        <section className="space-y-3 rounded-[1.25rem] border border-border bg-secondary/50 p-6">
          <h2 className="text-2xl font-bold">{copy.feeSupportTitle}</h2>
          <p className="text-muted-foreground">{copy.feeSupportIntro}</p>
          <ul className="list-disc space-y-2 ps-6">
            {copy.eligibility.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="text-sm text-muted-foreground">{copy.feeSupportFormNote}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline"><Link href={FEE_SUPPORT_ADMISSION_PATH} hrefLang="en-PK">{copy.feeSupportCta} ({locale === "ur" ? "انگریزی فارم" : "English form"})</Link></Button>
            <Button asChild variant="ghost">
              <a href={COUNSELLING_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="me-2 size-4" aria-hidden="true" />
                WhatsApp
              </a>
            </Button>
          </div>
        </section>
      </article>
    </LocaleShell>
  );
}

export function LocalizedHelpPage({ locale }: { locale: L }) {
  const copy = HELP_COPY[locale];
  const url = absoluteLocalized("/help", locale);
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: copy.h1,
    description: copy.intro,
    inLanguage: LOCALE_META[locale].hreflang,
    step: copy.sections.slice(0, 6).map((section, index) => ({ "@type": "HowToStep", position: index + 1, name: section.title, text: section.items.join(" ") })),
  };
  return (
    <LocaleShell locale={locale}>
      <JsonLd data={[howTo, breadcrumb(copy.h1, url)]} />
      <article className="container max-w-3xl space-y-8 py-12 sm:py-16">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold md:text-5xl">{copy.h1}</h1>
          <p className="text-lg text-muted-foreground">{copy.intro}</p>
        </header>
        {copy.sections.map((section) => (
          <section key={section.title} className="border-t border-border pt-5">
            <h2 className="text-xl font-bold">{section.title}</h2>
            <ul className="mt-3 list-disc space-y-2 ps-6 text-muted-foreground">
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}
        <div className="flex flex-wrap gap-4">
          <Button asChild><a href={COUNSELLING_WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle className="me-2 size-4" aria-hidden="true" />WhatsApp</a></Button>
          <Button asChild variant="outline"><Link href="/help/students">{copy.englishGuide}</Link></Button>
        </div>
      </article>
    </LocaleShell>
  );
}

function PolicySummary({ locale, copy, basePath, englishPath }: { locale: L; copy: PolicyCopy; basePath: string; englishPath: string }) {
  return (
    <LocaleShell locale={locale}>
      <JsonLd data={breadcrumb(copy.h1, absoluteLocalized(basePath, locale))} />
      <article className="container max-w-3xl space-y-8 py-12 sm:py-16">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold md:text-5xl">{copy.h1}</h1>
          <p className="rounded-xl border border-highlight/60 bg-highlight/10 p-4 text-sm">{copy.bindingNote}</p>
        </header>
        {copy.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-bold">{section.title}</h2>
            <ul className="mt-3 list-disc space-y-2 ps-6 text-muted-foreground">
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}
        <Button asChild variant="outline"><Link href={englishPath}>{copy.readFull}</Link></Button>
      </article>
    </LocaleShell>
  );
}

export function LocalizedTermsPage({ locale }: { locale: L }) {
  return <PolicySummary locale={locale} copy={TERMS_COPY[locale]} basePath="/terms" englishPath="/terms" />;
}

export function LocalizedRefundPage({ locale }: { locale: L }) {
  return <PolicySummary locale={locale} copy={REFUND_COPY[locale]} basePath="/refund-policy" englishPath="/refund-policy" />;
}
