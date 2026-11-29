import type { Course } from "@/lib/courses/types";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

interface CourseJsonLdProps {
  course: Course;
}

export function CourseJsonLd({ course }: CourseJsonLdProps) {
  const url = `${SITE_URL}/courses/${course.slug}`;
  const imageUrl = absoluteUrl(course.seo.ogImage ?? "/og/home.png");

  const courseSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.seo.description,
    url,
    image: imageUrl,
    "@id": `${url}#course`,
    provider: { "@id": `${SITE_URL}/#organization` },
    educationalLevel: course.level,
    teaches: course.learningOutcomes,
    about: course.tools,
    inLanguage: "en-PK",
    offers: {
      "@type": "Offer",
      category: "Paid",
      url: `${SITE_URL}/admission?course=${course.slug}`,
      description: `${course.pricing.displayLabel ?? "Custom quote"}. Indicative; final fee confirmed in a written offer.`,
      availability: "https://schema.org/InStock",
      ...(course.pricing.startingAmount && {
        price: course.pricing.startingAmount,
        priceCurrency: course.pricing.currency ?? "PKR",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: course.pricing.startingAmount,
          priceCurrency: course.pricing.currency ?? "PKR",
        },
      }),
    },
    ...(course.isoDuration && { timeRequired: course.isoDuration }),
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        name: "1-to-1 or small group, live online",
        courseMode: "Online",
        location: { "@type": "VirtualLocation", url: "https://meet.google.com" },
        ...(course.instructor && {
          instructor: {
            "@type": "Person",
            name: course.instructor.name,
            jobTitle: course.instructor.role,
            image: absoluteUrl(course.instructor.image.src),
          },
        }),
      },
      {
        "@type": "CourseInstance",
        name: "Campus learning on request",
        courseMode: "Onsite",
        location: {
          "@type": "Place",
          name: "Pakish Institute, Gulshan-e-Iqbal campus",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Main University Road, Gulshan-e-Iqbal",
            addressLocality: "Karachi",
            addressRegion: "Sindh",
            addressCountry: "PK",
          },
        },
      },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Courses",
        item: `${SITE_URL}/courses`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: course.title,
        item: url,
      },
    ],
  };

  const faqSchema =
    course.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: course.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  const schemas = [courseSchema, breadcrumbSchema, faqSchema].filter(Boolean);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
