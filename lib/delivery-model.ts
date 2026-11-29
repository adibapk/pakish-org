/**
 * Single source of truth for how Pakish Institute delivers training.
 * Policy: online-first and decided case by case after free counselling
 * (owner decision 2026-11-29). Use these strings everywhere so the
 * wording stays consistent across pages, FAQ, SEO and llms.txt.
 */

import { PAYMENT_CONFIRMATION } from "@/lib/payment-methods";

export const SLOGAN_ROMAN_URDU = "Hum parhatay nahi, sikhatay hain";
export const SLOGAN_ENGLISH = "We don't just teach. We build skills.";

export const COUNSELLING_WHATSAPP_URL = `https://wa.me/${PAYMENT_CONFIRMATION.whatsappE164}?text=${encodeURIComponent(
  "Assalamualaikum, I would like free counselling to choose the right course."
)}`;

export const COUNSELLING = {
  title: "Free counselling before you apply",
  short: "Not sure which course fits you? Get free counselling on WhatsApp.",
  description:
    "Tell us your interests, goals and schedule on WhatsApp, phone or email. We suggest a course, a format and a realistic plan before you pay anything.",
  cta: "Get free counselling",
} as const;

export type DeliveryFormatId =
  | "one-to-one"
  | "small-group"
  | "organisation"
  | "campus";

export interface DeliveryFormat {
  id: DeliveryFormatId;
  title: string;
  bestFor: string;
  description: string;
  points: string[];
  cta: string;
  href: string;
}

export const DELIVERY_FORMATS: DeliveryFormat[] = [
  {
    id: "one-to-one",
    title: "1-to-1 Live Online",
    bestFor: "Fastest progress on your own schedule",
    description:
      "A dedicated instructor teaches only you, live on Google Meet (or Zoom if agreed), at times that suit you.",
    points: [
      "Pace and examples built around your goals",
      "Learn from anywhere in Pakistan or abroad",
      "Practical tasks reviewed by your instructor",
    ],
    cta: "Apply for 1-to-1",
    href: "/admission?training=live-online",
  },
  {
    id: "small-group",
    title: "Small Group Live Online",
    bestFor: "Lower fee per person, learning with peers",
    description:
      "Learn together with friends, classmates or colleagues from any city. A group of 3–6 learners usually pays up to 25% less per person.",
    points: [
      "Bring your own group, or ask us to add you to one",
      "Same practical, project-based syllabus",
      "Final per-person fee depends on the confirmed group size",
    ],
    cta: "Apply as a group",
    href: "/admission?training=group-online",
  },
  {
    id: "organisation",
    title: "Team & Organisation Training",
    bestFor: "Offices and institutions upskilling their staff",
    description:
      "AI and digital-skills training built around your team's real work, delivered at your premises or live on Google Meet — for example one to three sessions a week.",
    points: [
      "Short needs assessment before we propose a plan",
      "Your workflows, tools and documents as examples",
      "On-site in Karachi, or online for teams anywhere",
    ],
    cta: "Request team training",
    href: "/admission?training=office-team",
  },
  {
    id: "campus",
    title: "Campus Learning (on request)",
    bestFor: "Learners who prefer face-to-face classes",
    description:
      "Prefer to learn in person? Ask about sessions at our Gulshan-e-Iqbal campus on Main University Road, Karachi. We arrange this case by case.",
    points: [
      "Arranged when an instructor and timing are available",
      "Same syllabus and fee approach as online learning",
    ],
    cta: "Ask about campus learning",
    href: "/campus/gulshan-e-iqbal",
  },
];

export const WORKSPACE_PERK = {
  title: "Your own @pakish.org learning account",
  description:
    "Paid 1-to-1 and group packages include a Pakish Google Workspace account (for example yourname@pakish.org) for your course period: Google Meet, Gmail, Drive and Docs under one professional login.",
  personalGmailNote:
    "Prefer your personal Gmail? That works too — you can join Google Meet classes with it, but without the Workspace account benefits.",
} as const;

export const FEE_POLICY = {
  short: "Fees shown are indicative.",
  description:
    "Fees on this website are indicative starting points. Your final fee depends on the format (1-to-1, group or team), duration, group size and customisation, and can be lower or higher. We confirm it in a dated written offer after counselling — you never pay just by clicking Apply.",
  installments:
    "Installments may be available on request for longer programs.",
} as const;

export const HOW_IT_WORKS = [
  {
    title: "Free counselling",
    description:
      "Share your goals on WhatsApp, phone or email, or send an admission request.",
  },
  {
    title: "Agree on format and plan",
    description:
      "1-to-1, small group, team or campus — plus platform, schedule and duration.",
  },
  {
    title: "Written fee offer",
    description:
      "You receive a dated offer with the final fee before any payment request.",
  },
  {
    title: "Start learning",
    description:
      "After payment is verified, you get your class schedule and Academy access.",
  },
] as const;

/** One-line summary used in metadata, JSON-LD and llms.txt. */
export const DELIVERY_SUMMARY =
  "Live online 1-to-1 and small-group training on Google Meet (or Zoom if agreed), team training at your office or online, and campus learning in Gulshan-e-Iqbal, Karachi on request — planned case by case after free counselling.";
