import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  COUNSELLING,
  COUNSELLING_WHATSAPP_URL,
  DELIVERY_FORMATS,
  FEE_POLICY,
  WORKSPACE_PERK,
  type DeliveryFormatId,
} from "@/lib/delivery-model";
import { WORKSHOP_PATH } from "@/lib/workshops";
import {
  ArrowRight,
  Building2,
  Check,
  MapPin,
  MessageCircle,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

const formatIcons: Record<DeliveryFormatId, LucideIcon> = {
  "one-to-one": User,
  "small-group": Users,
  organisation: Building2,
  campus: MapPin,
};

export const LearningOptionsSection = () => {
  return (
    <section id="learning-options" className="w-full py-16 sm:py-24">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-2 text-lg tracking-wider text-primary">
            Ways to Learn
          </p>
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Learn 1-to-1, in a Small Group, or as a Team
          </h2>
          <p className="text-xl text-muted-foreground">
            Every learner is different, so we plan each admission case by case.
            Choose the format that suits your goals, budget and schedule — we
            agree the details with you during free counselling.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {DELIVERY_FORMATS.map((format) => {
            const Icon = formatIcons[format.id];
            return (
              <Card
                key={format.id}
                className="flex flex-col bg-background transition-shadow hover:shadow-md"
              >
                <CardHeader>
                  <div className="mb-4 inline-flex w-fit rounded-full bg-primary/10 p-3 ring-8 ring-primary/5">
                    <Icon className="size-6 text-primary" aria-hidden="true" />
                  </div>
                  <CardTitle>{format.title}</CardTitle>
                  <p className="text-sm font-medium text-primary">
                    {format.bestFor}
                  </p>
                  <CardDescription className="text-base">
                    {format.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {format.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="secondary" className="w-full">
                    <Link href={format.href}>
                      {format.cta}
                      <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-secondary bg-card p-6">
            <h3 className="text-xl font-semibold text-foreground">
              {WORKSPACE_PERK.title}
            </h3>
            <p className="mt-2 text-muted-foreground">
              {WORKSPACE_PERK.description}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {WORKSPACE_PERK.personalGmailNote}
            </p>
          </div>
          <div className="rounded-xl border border-secondary bg-card p-6">
            <h3 className="text-xl font-semibold text-foreground">
              {COUNSELLING.title}
            </h3>
            <p className="mt-2 text-muted-foreground">
              {COUNSELLING.description}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {FEE_POLICY.short} {FEE_POLICY.installments}
            </p>
            <Button asChild className="mt-4 w-full sm:w-auto">
              <a
                href={COUNSELLING_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 size-4" aria-hidden="true" />
                {COUNSELLING.cta}
              </a>
            </Button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm">
          New to Pakish Institute?{" "}
          <Link
            href={WORKSHOP_PATH}
            className="font-medium text-primary underline underline-offset-4"
          >
            Try a free weekend workshop in Karachi
          </Link>
          .
        </p>
      </div>
    </section>
  );
};
