import type { InsightCategory } from "@/lib/insights/types";
import type { Locale } from "../config";

export interface InsightsUiCopy {
  indexMetaTitle: string;
  indexMetaDescription: string;
  indexBadge: string;
  indexH1: string;
  indexIntro: string;
  indexBreadcrumb: string;
  home: string;
  readInsight: string;
  readArticle: string;
  back: string;
  quickAnswer: string;
  sources: string;
  faqTitle: string;
  ctaTitle: string;
  ctaText: string;
  exploreCourses: string;
  apply: string;
  related: string;
  author: string;
  translationNote: string;
  categories: Record<InsightCategory, string>;
}

export const INSIGHTS_UI: Record<Locale, InsightsUiCopy> = {
  en: {
    indexMetaTitle: "Women in Tech Pakistan: AI & Freelancing Insights | Pakish.ORG",
    indexMetaDescription:
      "Sourced stories and practical guides on women in tech in Pakistan, including Generative AI, freelancing, remote careers, and digital skills.",
    indexBadge: "Research & Stories",
    indexH1: "Pakish.ORG Insights",
    indexIntro:
      "Achievement stories, practical guides, and research on women in tech, freelancing, and generative AI across Pakistan.",
    indexBreadcrumb: "Insights",
    home: "Home",
    readInsight: "Read insight →",
    readArticle: "Read article →",
    back: "Back to Insights",
    quickAnswer: "Quick answer",
    sources: "Sources",
    faqTitle: "Frequently asked questions",
    ctaTitle: "Ready to build your tech career?",
    ctaText:
      "Explore professional IT & AI programs at Gulshan-e-Iqbal, Karachi, live online, or team training formats. Contact admissions for enrollment details and course fees.",
    exploreCourses: "Explore Courses",
    apply: "Apply for Admission",
    related: "Related insights",
    author: "Pakish.ORG Editorial",
    translationNote: "",
    categories: {
      achievement: "Achievement Story",
      "women-in-tech": "Women in Tech",
      freelancing: "Freelancing Guide",
      "generative-ai": "Generative AI",
      pakistan: "Pakistan",
    },
  },
  rur: {
    indexMetaTitle: "Women in Tech Pakistan: AI aur Freelancing Mazameen",
    indexMetaDescription:
      "Pakistan mein tech ki khawateen, Generative AI, freelancing, remote careers aur digital skills par mustanad kahaniyan aur amli guides, Roman Urdu mein.",
    indexBadge: "Research aur kahaniyan",
    indexH1: "Pakish.ORG Insights: Mazameen",
    indexIntro:
      "Pakistan bhar mein tech mein khawateen, freelancing aur generative AI par kamyabi ki kahaniyan, amli guides aur research.",
    indexBreadcrumb: "Insights",
    home: "Home",
    readInsight: "Mazmoon parhein →",
    readArticle: "Mazmoon parhein →",
    back: "Tamam mazameen",
    quickAnswer: "Mukhtasar jawab",
    sources: "Hawalay (sources)",
    faqTitle: "Aam sawalaat",
    ctaTitle: "Apna tech career banane ke liye tayyar hain?",
    ctaText:
      "Gulshan-e-Iqbal, Karachi campus, live online ya team training mein professional IT aur AI programs dekhein. Dakhlay aur fees ki tafseel ke liye admissions se rabta karein.",
    exploreCourses: "Courses dekhein",
    apply: "Admission ke liye apply karein",
    related: "Mutalliqa mazameen",
    author: "Pakish.ORG Idaria",
    translationNote:
      "Yeh mazmoon English se Roman Urdu mein tarjuma kiya gaya hai. Hawalay aur links asal English sources ke hain.",
    categories: {
      achievement: "Kamyabi ki kahani",
      "women-in-tech": "Tech mein khawateen",
      freelancing: "Freelancing guide",
      "generative-ai": "Generative AI",
      pakistan: "Pakistan",
    },
  },
  ur: {
    indexMetaTitle: "پاکستان میں ٹیک اور خواتین: اے آئی اور فری لانسنگ مضامین",
    indexMetaDescription:
      "پاکستان میں ٹیکنالوجی سے وابستہ خواتین، جنریٹیو اے آئی، فری لانسنگ، ریموٹ کیریئر اور ڈیجیٹل مہارتوں پر مستند کہانیاں اور عملی رہنمائی، اردو میں۔",
    indexBadge: "تحقیق اور کہانیاں",
    indexH1: "پاکش ڈاٹ او آر جی کے مضامین",
    indexIntro:
      "پورے پاکستان میں ٹیکنالوجی میں خواتین، فری لانسنگ اور جنریٹیو اے آئی پر کامیابی کی کہانیاں، عملی رہنمائی اور تحقیق۔",
    indexBreadcrumb: "مضامین",
    home: "ہوم",
    readInsight: "مضمون پڑھیں ←",
    readArticle: "مضمون پڑھیں ←",
    back: "تمام مضامین",
    quickAnswer: "مختصر جواب",
    sources: "حوالہ جات",
    faqTitle: "عام سوالات",
    ctaTitle: "اپنا ٹیک کیریئر بنانے کے لیے تیار ہیں؟",
    ctaText:
      "گلشنِ اقبال، کراچی کیمپس، لائیو آن لائن یا ٹیم ٹریننگ میں پیشہ ورانہ آئی ٹی اور اے آئی پروگرام دیکھیں۔ داخلے اور فیس کی تفصیل کے لیے ایڈمیشن ٹیم سے رابطہ کریں۔",
    exploreCourses: "کورسز دیکھیں",
    apply: "داخلے کے لیے اپلائی کریں",
    related: "متعلقہ مضامین",
    author: "پاکش ڈاٹ او آر جی ادارتی ٹیم",
    translationNote: "یہ مضمون انگریزی سے اردو میں ترجمہ کیا گیا ہے۔ حوالہ جات اور لنکس اصل انگریزی ذرائع کے ہیں۔",
    categories: {
      achievement: "کامیابی کی کہانی",
      "women-in-tech": "ٹیکنالوجی میں خواتین",
      freelancing: "فری لانسنگ رہنمائی",
      "generative-ai": "جنریٹیو اے آئی",
      pakistan: "پاکستان",
    },
  },
};

/** Dates: English month names for en/rur, Urdu month names for ur; Western digits everywhere. */
export function formatInsightDateLocalized(iso: string, locale: Locale): string {
  const date = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  if (locale === "ur") {
    return date.toLocaleDateString("ur-PK-u-nu-latn", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  }
  if (locale === "rur") {
    return date.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  }
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
