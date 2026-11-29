import { Button } from "@/components/ui/button";
import { getAllCourses, getCoursePath } from "@/lib/courses";
import { COUNSELLING_WHATSAPP_URL, SLOGAN_ENGLISH } from "@/lib/delivery-model";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

export const SLOGAN_URDU = "ہم پڑھاتے نہیں، سکھاتے ہیں";

/** Real projects from the course pages: the proof of "sikhatay hain". */
function getBuildList() {
  return getAllCourses()
    .filter((course) => course.projectExample)
    .slice(0, 5)
    .map((course) => ({
      project: course.projectExample!.title,
      course: course.shortTitle,
      href: `${getCoursePath(course.slug)}#sample-project`,
      duration: course.duration,
    }));
}

export const HeroSection = () => {
  const builds = getBuildList();

  return (
    <section className="container w-full pb-12 pt-10 md:pb-20 md:pt-16">
      <div className="grid items-start gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Pakish Institute, backed by Pakish Group since 1999
          </p>

          <p className="font-display mt-6 text-[2.35rem] font-extrabold leading-[1.05] text-foreground sm:text-5xl xl:text-[4.25rem]">
            <span className="haldi-mark box-decoration-clone">Hum parhatay nahi,</span>
            <br />
            sikhatay hain.
          </p>
          <p
            lang="ur"
            dir="rtl"
            className="font-urdu mt-5 w-fit text-2xl !leading-[2.3] text-primary sm:text-3xl"
          >
            {SLOGAN_URDU}
          </p>
          <p className="mt-2 text-base text-muted-foreground">{SLOGAN_ENGLISH}</p>

          <h1 className="mt-8 max-w-2xl text-2xl font-bold leading-snug sm:text-3xl">
            Practical IT and AI courses, live online across Pakistan and in Karachi
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Learn Generative AI, automation, web development, WordPress, cloud
            and freelancing 1-to-1 or in a small group with a working
            instructor, or bring us in to train your team. Every course ends in
            something you have built yourself.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="font-semibold">
              <Link href="/courses">Explore courses</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-semibold">
              <a href={COUNSELLING_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 size-5" aria-hidden="true" />
                Get free counselling
              </a>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Counselling is free on WhatsApp. Fees are confirmed in writing before you pay.
          </p>
        </div>

        <aside
          aria-labelledby="builds-heading"
          className="rounded-[1.5rem] border border-border bg-card p-6 sm:p-8"
        >
          <h2 id="builds-heading" className="text-xl font-bold">
            What learners build here
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Real project briefs from our course pages.
          </p>
          <ul className="mt-6 divide-y divide-border">
            {builds.map((build) => (
              <li key={build.project}>
                <Link href={build.href} className="group block rounded-md py-4">
                  <span className="block font-semibold leading-snug text-foreground group-hover:text-primary">
                    {build.project}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {build.course}, {build.duration}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
};
