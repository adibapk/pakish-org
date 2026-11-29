import { ACADEMY_LOGIN_URL } from "@/lib/academy";
import { getAllCourses } from "@/lib/courses";
import { WORKSHOP_PATH } from "@/lib/workshops";
import { localizePath, type Locale } from "./config";
import { SITE_COPY } from "./content";
import { getCourseTranslation } from "./courses";

export interface LocalizedNavLink {
  href: string;
  label: string;
  description?: string;
  external?: boolean;
}

const TRAINING_DESCRIPTIONS: Record<Locale, string[]> = {
  en: [
    "A dedicated instructor on Google Meet or Zoom, on your schedule.",
    "Learn with friends or colleagues from any city and pay less per person.",
    "AI and digital skills for your staff, at your office or online.",
    "Not sure what to learn? Tell us your goals and we will suggest a plan.",
    "Free introductory workshops on weekends at our Karachi campus.",
    "Face-to-face learning in Gulshan-e-Iqbal, Karachi, arranged on request.",
  ],
  rur: [
    "Google Meet ya Zoom par sirf aap ke liye instructor, aap ke waqt par.",
    "Kisi bhi shehar se doston ya colleagues ke saath seekhein, per person kam fees.",
    "Aap ke staff ke liye AI aur digital skills, daftar mein ya online.",
    "Samajh nahi aa raha kya seekhein? Maqsad batayein, hum plan suggest karenge.",
    "Karachi campus par weekend ki muft ibtidai workshops.",
    "Gulshan-e-Iqbal, Karachi mein aamne saamne seekhna, darkhwast par.",
  ],
  ur: [
    "گوگل میٹ یا زوم پر صرف آپ کے لیے انسٹرکٹر، آپ کے وقت پر۔",
    "کسی بھی شہر سے دوستوں یا ساتھیوں کے ساتھ سیکھیں، فی کس کم فیس۔",
    "آپ کے عملے کے لیے اے آئی اور ڈیجیٹل مہارتیں، دفتر میں یا آن لائن۔",
    "سمجھ نہیں آ رہا کیا سیکھیں؟ مقصد بتائیں، ہم منصوبہ تجویز کریں گے۔",
    "کراچی کیمپس پر ویک اینڈ کی مفت ابتدائی ورکشاپس۔",
    "گلشنِ اقبال، کراچی میں آمنے سامنے سیکھنا، درخواست پر۔",
  ],
};

const SECTION_LABELS: Record<Locale, { learn: string; community: string; access: string; support: string; allCoursesDescription: string; help: string; payment: string; terms: string; refund: string; faq: string }> = {
  en: { learn: "Learn", community: "Community", access: "Student Access", support: "Admissions & Support", allCoursesDescription: "Browse AI, web, cloud and digital skills programs.", help: "Help", payment: "Payment Methods", terms: "Terms", refund: "Payment & Cancellation", faq: "FAQ" },
  rur: { learn: "Seekhein", community: "Community", access: "Students ke liye", support: "Admission aur madad", allCoursesDescription: "AI, web, cloud aur digital skills ke tamam courses.", help: "Madad", payment: "Payment ke tareeqe", terms: "Terms", refund: "Payment aur Cancellation", faq: "Aam sawalaat" },
  ur: { learn: "سیکھیں", community: "کمیونٹی", access: "طلبہ کے لیے", support: "داخلہ اور مدد", allCoursesDescription: "اے آئی، ویب، کلاؤڈ اور ڈیجیٹل مہارتوں کے تمام کورسز۔", help: "مدد", payment: "ادائیگی کے طریقے", terms: "شرائط", refund: "ادائیگی اور منسوخی", faq: "عام سوالات" },
};

export function getLocalizedNav(locale: Locale) {
  const copy = SITE_COPY[locale].nav;
  const labels = SECTION_LABELS[locale];
  const descriptions = TRAINING_DESCRIPTIONS[locale];
  const lp = (path: string) => localizePath(path, locale);
  const withQuery = (path: string, query: string) => `${lp(path)}?${query}`;

  const courses: LocalizedNavLink[] = getAllCourses().map((course) => {
    const tr = locale === "en" ? null : getCourseTranslation(locale, course.slug);
    return {
      href: lp(`/courses/${course.slug}`),
      label: tr?.title ?? course.shortTitle,
      description: tr?.summary ?? course.summary,
    };
  });

  const training: LocalizedNavLink[] = [
    { href: withQuery("/admission", "training=live-online"), label: copy.oneToOne, description: descriptions[0] },
    { href: withQuery("/admission", "training=group-online"), label: copy.group, description: descriptions[1] },
    { href: withQuery("/admission", "training=office-team"), label: copy.team, description: descriptions[2] },
    { href: locale === "en" ? "/?subject=counselling#contact" : `${lp("/")}#faq`, label: copy.counselling, description: descriptions[3] },
    { href: locale === "en" ? WORKSHOP_PATH : lp(WORKSHOP_PATH), label: copy.workshops, description: descriptions[4] },
    { href: lp("/campus/gulshan-e-iqbal"), label: copy.campus, description: descriptions[5] },
  ];

  const primary: LocalizedNavLink[] = [
    { href: lp("/womens-empowerment"), label: copy.womensEmpowerment },
    { href: lp("/insights"), label: copy.insights },
    { href: ACADEMY_LOGIN_URL, label: copy.academy, external: true },
  ];

  const support: LocalizedNavLink[] = [
    { href: lp("/admission"), label: copy.apply },
    { href: lp("/help"), label: labels.help },
    { href: lp("/payment-methods"), label: labels.payment },
    { href: lp("/terms"), label: labels.terms },
    { href: lp("/refund-policy"), label: labels.refund },
    { href: `${lp("/")}#faq`, label: labels.faq },
  ];

  return {
    coursesLabel: copy.courses,
    allCourses: { href: lp("/courses"), label: copy.allCourses, description: labels.allCoursesDescription },
    courses,
    trainingLabel: copy.training,
    training,
    primary,
    support,
    labels,
  };
}
