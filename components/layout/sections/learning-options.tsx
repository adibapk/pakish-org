import { Button } from "@/components/ui/button";
import {
  COUNSELLING,
  COUNSELLING_WHATSAPP_URL,
  DELIVERY_FORMATS,
  FEE_POLICY,
  WORKSPACE_PERK,
} from "@/lib/delivery-model";
import { WORKSHOP_PATH } from "@/lib/workshops";
import { MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";

export const LearningOptionsSection = () => {
  const main = DELIVERY_FORMATS.filter((format) => format.id !== "campus");
  const campus = DELIVERY_FORMATS.find((format) => format.id === "campus");

  return (
    <section id="learning-options" className="w-full border-y border-border bg-secondary/50 py-16 sm:py-24">
      <div className="container">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold md:text-5xl">Choose how you learn</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We plan every admission case by case. Pick the format that suits your
            goals, budget and time; we settle the details with you during free
            counselling.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-border bg-card">
          {main.map((format) => (
            <article
              key={format.id}
              className="grid gap-4 border-b border-border p-6 last:border-b-0 sm:p-8 lg:grid-cols-[0.9fr_1.4fr_auto] lg:items-center lg:gap-10"
            >
              <div>
                <h3 className="text-2xl font-bold">{format.title}</h3>
                <p className="mt-1 font-medium text-primary">{format.bestFor}</p>
              </div>
              <div>
                <p className="text-muted-foreground">{format.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {format.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <Button asChild variant={format.id === "small-group" ? "default" : "outline"} className="w-full lg:w-auto">
                <Link href={format.href}>{format.cta}</Link>
              </Button>
            </article>
          ))}
        </div>

        {campus && (
          <p className="mt-5 flex items-start gap-2 text-muted-foreground">
            <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <span>
              {campus.description}{" "}
              <Link href={campus.href} className="font-medium text-link underline underline-offset-4">
                {campus.cta}
              </Link>
              {" · "}
              <Link href={WORKSHOP_PATH} className="font-medium text-link underline underline-offset-4">
                Free weekend workshops
              </Link>
            </span>
          </p>
        )}

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-[1.25rem] border border-border bg-card p-6 sm:p-8">
            <h3 className="text-xl font-bold">{WORKSPACE_PERK.title}</h3>
            <p className="mt-2 text-muted-foreground">{WORKSPACE_PERK.description}</p>
            <p className="mt-3 text-sm text-muted-foreground">{WORKSPACE_PERK.personalGmailNote}</p>
          </div>
          <div className="rounded-[1.25rem] bg-primary p-6 text-primary-foreground sm:p-8">
            <h3 className="text-xl font-bold">{COUNSELLING.title}</h3>
            <p className="mt-2 opacity-90">{COUNSELLING.description}</p>
            <p className="mt-3 text-sm opacity-80">
              {FEE_POLICY.short} {FEE_POLICY.installments}
            </p>
            <Button asChild variant="secondary" className="mt-5 font-semibold">
              <a href={COUNSELLING_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 size-4" aria-hidden="true" />
                {COUNSELLING.cta}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
