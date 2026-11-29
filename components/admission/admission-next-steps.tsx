"use client";

import { PaymentProofForm } from "@/components/admission/payment-proof-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  buildAdmissionWhatsAppUrl,
  type AdmissionRequestPayload,
} from "@/lib/admission";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { ADMISSION_NEXT_STEPS_COPY } from "@/lib/i18n/next-steps";
import { trackEvent } from "@/lib/analytics";
import { PAYMENT_CONFIRMATION } from "@/lib/payment-methods";
import { CheckCircle2, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";

interface AdmissionNextStepsProps {
  request: AdmissionRequestPayload;
  locale?: Locale;
}

export function AdmissionNextSteps({ request, locale = "en" }: AdmissionNextStepsProps) {
  const t = ADMISSION_NEXT_STEPS_COPY[locale];
  const lp = (path: string) => localizePath(path, locale);
  const whatsappHref = buildAdmissionWhatsAppUrl(request);
  const emailHref = `mailto:${PAYMENT_CONFIRMATION.emailPreferred}`;

  return (
    <section className="container pb-16 pt-12 sm:pb-24 sm:pt-16">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="size-8" />
          </div>
          <p className="mb-2 text-lg tracking-wider text-primary">
            {t.received}
          </p>
          <h1 className="text-3xl font-bold md:text-4xl">
            {t.h1}
          </h1>
          <p className="mt-3 text-muted-foreground">
            {t.thanksLead(request.fullName)}
            <span className="font-medium text-foreground">
              {request.courseTitle}
            </span>
            {t.statusNote(request.leadStatus)}
          </p>
          <p className="mt-3 rounded-lg border border-secondary bg-muted/40 px-4 py-3 text-sm font-medium text-foreground">
            {t.leadReference} <span dir="ltr">{request.clientRequestId}</span>
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            {t.noInviteNote}
          </p>
        </div>

        <Card className="border-secondary">
          <CardHeader>
            <CardTitle>{t.reviewTitle}</CardTitle>
            <CardDescription>{t.reviewDescription}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {t.steps.map((item) => (
              <div
                key={item.step}
                className="flex gap-4 rounded-xl border border-secondary bg-muted/30 p-4"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {item.step}
                </div>
                <div className="pt-1">
                  <p className="font-medium text-foreground">{item.title}</p>
                  {item.detail ? (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.detail}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild size="lg">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_clicked", {
                  context: "admission_continue",
                  request_id: request.clientRequestId,
                })
              }
            >
              <MessageCircle className="me-2 size-4" aria-hidden="true" />
              {t.whatsappCta}
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/help/students">{t.studentGuide}</Link>
          </Button>
        </div>

        <Card className="border-secondary">
          <CardHeader>
            <CardTitle className="text-xl">{t.paymentTitle}</CardTitle>
            <CardDescription>{t.paymentConfirmNote}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.policyRequestNote}{" "}
              <Link
                href={lp("/terms")}
                className="font-medium text-primary hover:underline"
              >
                {t.terms}
              </Link>
              {" · "}
              <Link
                href={lp("/refund-policy")}
                className="font-medium text-primary hover:underline"
              >
                {t.refund}
              </Link>
            </p>
            <Button asChild variant="outline">
              <Link
                href={lp("/payment-methods")}
                onClick={() =>
                  trackEvent("payment_page_visited", {
                    request_id: request.clientRequestId,
                    source: "admission_next_steps",
                  })
                }
              >
                {t.viewPaymentMethods}
              </Link>
            </Button>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="outline" className="justify-start">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="me-2 size-4" aria-hidden="true" />
                  WhatsApp: <span dir="ltr" className="ms-1">{PAYMENT_CONFIRMATION.whatsappDisplay}</span>
                </a>
              </Button>
              <Button asChild variant="outline" className="justify-start">
                <a href={emailHref}>
                  <Mail className="me-2 size-4" aria-hidden="true" />
                  {t.emailLabel}: <span dir="ltr" className="ms-1">{PAYMENT_CONFIRMATION.emailPreferred}</span>
                </a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              {t.proofInstructions(request.clientRequestId)}
            </p>
          </CardContent>
        </Card>

        <Card className="border-dashed border-secondary">
          <CardHeader>
            <CardTitle className="text-lg">{t.proofCardTitle}</CardTitle>
            <CardDescription>{t.proofCardDescription}</CardDescription>
          </CardHeader>
          <CardContent>
            <PaymentProofForm
              requestId={request.clientRequestId}
              courseTitle={request.courseTitle}
              copy={t.proof}
            />
          </CardContent>
        </Card>

        <div className="text-center space-y-2">
          <Button asChild variant="ghost">
            <Link href={lp("/courses")}>{t.browseCourses}</Link>
          </Button>
          <p className="text-xs text-muted-foreground">
            {t.academyAccessNote}
          </p>
        </div>
      </div>
    </section>
  );
}
