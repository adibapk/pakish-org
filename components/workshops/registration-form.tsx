"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { WORKSHOP_COPY, formatWorkshopDayLocalized } from "@/lib/i18n/workshops";
import {
  aiExperienceLevels,
  devices,
  formatWorkshopDay,
  participantCategories,
  workshop,
  workshopConsent,
  WORKSHOP_PHONE,
  WORKSHOP_WHATSAPP,
} from "@/lib/workshops";

const choiceClass =
  "flex cursor-pointer items-start gap-3 rounded-lg border border-border px-3 py-3 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary/5";
const controlClass =
  "mt-0.5 h-4 w-4 shrink-0 accent-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function RadioGroup({
  label,
  name,
  options,
  columns = false,
}: {
  label: string;
  name: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  columns?: boolean;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className={columns ? "grid gap-2 sm:grid-cols-2" : "grid gap-2"}>
        {options.map((option, index) => (
          <label key={option.value} className={choiceClass}>
            <input type="radio" name={name} value={option.value} required={index === 0} className={controlClass} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function WorkshopCourseOptions({
  locale,
  sessions,
}: {
  locale: Locale;
  sessions?: string[];
}) {
  const copy = WORKSHOP_COPY[locale];
  const courses = [
    {
      slug: "ai-productivity",
      title: copy.continueAi,
      description: copy.continueAiText,
      sessions: ["ai"],
    },
    {
      slug: "business-english-professional-communication",
      title: copy.continueEnglish,
      description: copy.continueEnglishText,
      sessions: ["english", "nlp"],
    },
  ].filter((course) => !sessions || course.sessions.some((id) => sessions.includes(id)));

  return (
    <section id="course-options" aria-labelledby="continue-learning" className="scroll-mt-28 rounded-2xl border bg-card p-5 sm:p-8">
      <h2 id="continue-learning" className="text-xl font-bold">{copy.continueTitle}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{copy.courseInquiryNote}</p>
      <ul className="mt-5 space-y-4">
        {courses.map(({ slug, title, description }) => (
          <li key={slug} className="rounded-xl border p-4">
            <h3 className="font-semibold">
              <Link className="text-primary underline underline-offset-4" href={localizePath(`/courses/${slug}`, locale)}>
                {title}
              </Link>
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
            <Button asChild variant="outline" className="mt-3 h-auto min-h-10 whitespace-normal text-start">
              <Link href={`${localizePath("/admission", locale)}?course=${slug}`}>
                {copy.courseInquiry}<span className="sr-only"> {title}</span>
              </Link>
            </Button>
          </li>
        ))}
      </ul>
      <Link className="mt-4 inline-block text-sm text-primary underline underline-offset-4" href={localizePath("/course-fees", locale)}>
        {copy.compareFees}
      </Link>
    </section>
  );
}

export function WorkshopRegistrationForm({ dates, locale = "en" }: { dates: string[]; locale?: Locale }) {
  const t = WORKSHOP_COPY[locale].form;
  const sessionTitles = WORKSHOP_COPY[locale].sessions;
  const optionLabel = (value: string) => t.options[value] ?? value;
  const dayLabel = (date: string) => (locale === "en" ? formatWorkshopDay(date) : formatWorkshopDayLocalized(date, locale));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [registration, setRegistration] = useState<{ date: string; sessions: string[] } | null>(null);
  const retry = useRef<{ body: string; id: string } | null>(null);
  const pendingRequest = useRef(false);
  const successHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (registration) successHeading.current?.focus();
  }, [registration]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRequest.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const sessions = data.getAll("sessions").map(String);
    if (field("fullName").length < 2) {
      setError(t.errors.name);
      form.querySelector<HTMLInputElement>('[name="fullName"]')?.focus();
      return;
    }
    const whatsapp = field("whatsapp");
    if (!/^\+?[\d ()-]+$/.test(whatsapp) || !/^\d{7,15}$/.test(whatsapp.replace(/\D/g, ""))) {
      setError(t.errors.phone);
      form.querySelector<HTMLInputElement>('[name="whatsapp"]')?.focus();
      return;
    }
    if (sessions.length === 0) {
      setError(t.errors.sessions);
      form.querySelector<HTMLInputElement>('[name="sessions"]')?.focus();
      return;
    }

    const preferredDate = field("preferredDate");
    const payload = {
      event: workshop.id,
      fullName: field("fullName"),
      age: field("age") ? Number(field("age")) : null,
      email: field("email"),
      whatsapp,
      organization: field("organization"),
      category: field("category"),
      sessions,
      preferredDate,
      aiExperience: field("aiExperience"),
      device: field("device"),
      learningGoal: field("learningGoal"),
      consent: data.has("consent"),
      website: field("website"),
    };
    const body = JSON.stringify(payload);
    if (retry.current?.body !== body) retry.current = { body, id: crypto.randomUUID() };

    setError("");
    pendingRequest.current = true;
    setPending(true);
    try {
      const response = await fetch("/api/workshops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, requestId: retry.current.id }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        setError(locale === "en" ? result.error || t.errors.generic : t.errors.generic);
        return;
      }
      setRegistration({ date: preferredDate, sessions });
    } catch {
      setError(t.errors.generic);
    } finally {
      pendingRequest.current = false;
      setPending(false);
    }
  }

  if (registration) {
    return (
      <div className="min-w-0 space-y-6">
        <section id="registration" className="scroll-mt-28 rounded-2xl border bg-card p-6 sm:p-8">
          <CheckCircle2 aria-hidden="true" className="mb-4 h-9 w-9 text-primary" />
          <h2 ref={successHeading} tabIndex={-1} className="text-2xl font-bold">{t.successTitle}</h2>
          <p className="mt-3 text-muted-foreground">{t.successText(dayLabel(registration.date), WORKSHOP_PHONE)}</p>
          <Button asChild className="mt-5">
            <a href={WORKSHOP_WHATSAPP}>{t.confirmWhatsApp}</a>
          </Button>
        </section>
        <WorkshopCourseOptions locale={locale} sessions={registration.sessions} />
      </div>
    );
  }

  const registrationForm = (
    <section id="registration" aria-labelledby="registration-heading" className="scroll-mt-28 rounded-2xl border bg-card p-5 sm:p-8">
      <h2 id="registration-heading" className="text-2xl font-bold tracking-tight">{t.title}</h2>
      <p className="mb-6 mt-2 text-sm text-muted-foreground">{t.intro}</p>
      <form method="post" action="/api/workshops" onSubmit={submit}>
        <fieldset disabled={pending} className="min-w-0 space-y-6">
          <RadioGroup
            label={t.preferredDate}
            name="preferredDate"
            options={dates.map((date) => ({ value: date, label: dayLabel(date) }))}
            columns
          />
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">{t.sessionsLegend}</legend>
            <div className="grid gap-2">
              {workshop.sessions.map((session) => (
                <label className={choiceClass} key={session.id}>
                  <input className={controlClass} type="checkbox" name="sessions" value={session.id} />
                  <span>{sessionTitles[session.id] ?? session.title}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-4 border-t pt-5 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium">
              <span>{t.fullName}</span>
              <Input name="fullName" autoComplete="name" required minLength={2} maxLength={100} />
            </label>
            <label className="space-y-2 text-sm font-medium">
              <span>{t.age} <span className="font-normal text-muted-foreground">{t.optional}</span></span>
              <Input name="age" type="number" inputMode="numeric" min={1} max={120} />
            </label>
            <label className="space-y-2 text-sm font-medium">
              <span>{t.email}</span>
              <Input name="email" type="email" autoComplete="email" required maxLength={254} />
            </label>
            <label className="space-y-2 text-sm font-medium">
              <span>{t.whatsapp}</span>
              <Input name="whatsapp" type="tel" autoComplete="tel" required maxLength={30} />
            </label>
            <label className="space-y-2 text-sm font-medium sm:col-span-2">
              <span>{t.organization} <span className="font-normal text-muted-foreground">{t.ifApplicable}</span></span>
              <Input name="organization" autoComplete="organization" maxLength={120} />
            </label>
          </div>
          <RadioGroup
            label={t.category}
            name="category"
            options={participantCategories.map((value) => ({ value, label: optionLabel(value) }))}
          />
          <div className="grid gap-5 border-t pt-5 sm:grid-cols-2">
            <RadioGroup
              label={t.aiExperience}
              name="aiExperience"
              options={aiExperienceLevels.map((value) => ({ value, label: optionLabel(value) }))}
              columns
            />
            <RadioGroup
              label={t.device}
              name="device"
              options={devices.map((value) => ({ value, label: optionLabel(value) }))}
              columns
            />
          </div>
          <label className="block space-y-2 text-sm font-medium">
            <span>{t.learningGoal} <span className="font-normal text-muted-foreground">{t.optional}</span></span>
            <Textarea className="bg-background" name="learningGoal" rows={3} maxLength={500} />
          </label>
          <div hidden aria-hidden="true">
            <input name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="border-t pt-5">
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
              <input type="checkbox" name="consent" required className={controlClass} />
              <span>{locale === "en" ? workshopConsent : t.consent}</span>
            </label>
            <Link href="/privacy" className="ms-7 mt-1 inline-block text-sm text-primary underline underline-offset-2">{t.privacy}</Link>
          </div>
          {error && (
            <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm">
              {error} <a href={WORKSHOP_WHATSAPP} className="font-semibold underline">{t.contactWhatsApp}</a>
            </p>
          )}
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            {pending ? t.submitting : t.submit}
          </Button>
        </fieldset>
      </form>
    </section>
  );

  return (
    <div className="min-w-0 space-y-6">
      {registrationForm}
      <WorkshopCourseOptions locale={locale} />
    </div>
  );
}
