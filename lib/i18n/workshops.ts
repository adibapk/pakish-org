/**
 * Workshop page + registration form copy. Submitted values (category, AI
 * experience, device, session IDs) stay in English for the API; only the
 * visible labels are translated.
 */

import type { Locale } from "./config";

export interface WorkshopCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  everyWeekend: string;
  venue: string;
  address: string;
  registerCta: string;
  scheduleTitle: string;
  timingsNote: string;
  upcomingDates: string;
  stayInTouch: string;
  exploreCourses: string;
  continueTitle: string;
  courseInquiry: string;
  courseInquiryNote: string;
  continueAi: string;
  continueAiText: string;
  continueEnglish: string;
  continueEnglishText: string;
  compareFees: string;
  sessions: Record<string, string>;
  dateLocale: string;
  form: {
    title: string;
    intro: string;
    preferredDate: string;
    sessionsLegend: string;
    fullName: string;
    age: string;
    optional: string;
    email: string;
    whatsapp: string;
    organization: string;
    ifApplicable: string;
    category: string;
    aiExperience: string;
    device: string;
    learningGoal: string;
    consent: string;
    privacy: string;
    contactWhatsApp: string;
    submitting: string;
    submit: string;
    successTitle: string;
    successText: (date: string, phone: string) => string;
    confirmWhatsApp: string;
    errors: { name: string; phone: string; sessions: string; generic: string };
    options: Record<string, string>;
  };
}

const EN: WorkshopCopy = {
  metaTitle: "Free AI and English Workshops in Karachi",
  metaDescription: "Register for free introductory workshops in AI and smart tools, English speaking and communication, and NLP at Pakish Institute's Gulshan-e-Iqbal campus.",
  eyebrow: "Pakish Institute, Karachi",
  h1: "Free Weekend Workshops in Gulshan-e-Iqbal, Karachi",
  intro: "Explore AI tools, practise speaking English and build stronger communication skills. All sessions are introductory, with free entry and limited seats.",
  everyWeekend: "Every Saturday and Sunday",
  venue: "Gulshan-e-Iqbal Campus",
  address: "Main University Road, Karachi",
  registerCta: "Register for free",
  scheduleTitle: "Workshop schedule",
  timingsNote: "Suggested timings*, Pakistan time",
  upcomingDates: "Upcoming dates to request",
  stayInTouch: "* After submitting this form, please stay in touch on WhatsApp to confirm your seat and coordinate any changes to the suggested timings. Please arrive 10–15 minutes before your confirmed session.",
  exploreCourses: "Explore related paid courses",
  continueTitle: "Continue learning after the workshop",
  courseInquiry: "Ask about this course",
  courseInquiryNote: "These are paid courses. Counselling is free, and we confirm the fee in writing before you pay.",
  continueAi: "AI Productivity and Automation course",
  continueAiText: "Practise using AI for documents, research and recurring tasks in a live course.",
  continueEnglish: "Business English and Professional Communication course",
  continueEnglishText: "Work on emails, interviews and presentations in training tailored to your goals.",
  compareFees: "Compare paid course fees and duration",
  sessions: {},
  dateLocale: "en-GB",
  form: {
    title: "Register for free",
    intro: "Choose a date and one or more workshops. Seats are subject to confirmation.",
    preferredDate: "Preferred date",
    sessionsLegend: "Workshops you want to attend",
    fullName: "Full name",
    age: "Age",
    optional: "(optional)",
    email: "Email address",
    whatsapp: "WhatsApp / mobile number",
    organization: "Company / institute",
    ifApplicable: "(if applicable)",
    category: "Which category describes you?",
    aiExperience: "AI experience",
    device: "Device you can bring",
    learningGoal: "What would you most like to learn?",
    consent: "I agree that Pakish Institute may contact me about this workshop and related learning opportunities. I understand that registration is free and seats are subject to confirmation.",
    privacy: "Privacy notice",
    contactWhatsApp: "Contact us on WhatsApp",
    submitting: "Submitting…",
    submit: "Submit registration",
    successTitle: "Registration received",
    successText: (date, phone) => `Your preferred date is ${date}. Please stay in touch on WhatsApp at ${phone} to confirm your seat and check for timing changes.`,
    confirmWhatsApp: "Confirm on WhatsApp",
    errors: {
      name: "Please enter your full name.",
      phone: "Please enter a valid WhatsApp or mobile number.",
      sessions: "Please select at least one workshop.",
      generic: "We couldn't submit your registration. Please try again.",
    },
    options: {},
  },
};

const RUR: WorkshopCopy = {
  metaTitle: "Karachi mein AI aur English ki Muft Workshops | Pakish Institute",
  metaDescription: "Pakish Institute ke Gulshan-e-Iqbal campus par AI aur smart tools, English bolne aur communication, aur NLP ki muft ibtidai workshops ke liye register karein.",
  eyebrow: "Pakish Institute, Karachi",
  h1: "Gulshan-e-Iqbal, Karachi mein Muft Weekend Workshops",
  intro: "AI tools ko samjhein, English bolne ki mashq karein aur behtar communication seekhein. Tamam sessions ibtidai hain, dakhla muft hai aur seats mehdood hain.",
  everyWeekend: "Har Saturday aur Sunday",
  venue: "Gulshan-e-Iqbal Campus",
  address: "Main University Road, Karachi",
  registerCta: "Muft register karein",
  scheduleTitle: "Workshop ka schedule",
  timingsNote: "Mujawwaza auqaat*, Pakistan ka waqt",
  upcomingDates: "Aane wali tareekhein",
  stayInTouch: "* Form bhejne ke baad seat ki tasdeeq aur waqt mein kisi tabdeeli ke liye WhatsApp par rabta rakhein. Tay shuda session se 10–15 minute pehle tashreef layein.",
  exploreCourses: "Mutaliqa paid courses dekhein",
  continueTitle: "Workshop ke baad seekhna jari rakhein",
  courseInquiry: "Is course ke bare mein poochein",
  courseInquiryNote: "Yeh paid courses hain. Counselling muft hai aur payment se pehle fees likhit mein tay hoti hai.",
  continueAi: "AI Productivity aur Automation course",
  continueAiText: "Live course mein documents, research aur rozana ke kaam ke liye AI ka istemal seekhein.",
  continueEnglish: "Business English aur Professional Communication course",
  continueEnglishText: "Aap ke maqsad ke mutabiq training mein emails, interviews aur presentations par kaam karein.",
  compareFees: "Paid courses ki fees aur muddat dekhein",
  sessions: {
    ai: "Rozana zindagi, parhai aur kaam ke liye AI aur smart tools",
    english: "English bolna aur communication",
    nlp: "NLP ki buniyad aur communication skills",
  },
  dateLocale: "en-GB",
  form: {
    title: "Muft register karein",
    intro: "Ek tareekh aur ek ya zyada workshops chunein. Seats tasdeeq se mashroot hain.",
    preferredDate: "Pasandeeda tareekh",
    sessionsLegend: "Jin workshops mein shamil hona chahte hain",
    fullName: "Poora naam",
    age: "Umar",
    optional: "(ikhtiyari)",
    email: "Email",
    whatsapp: "WhatsApp / mobile number",
    organization: "Company / idaara",
    ifApplicable: "(agar ho)",
    category: "Aap kis category mein aate hain?",
    aiExperience: "AI ka tajurba",
    device: "Aap kaunsa device la sakte hain",
    learningGoal: "Aap sab se zyada kya seekhna chahte hain?",
    consent: "Main ijazat deta/deti hoon ke Pakish Institute is workshop aur mutaliqa seekhne ke mauqon ke bare mein mujh se rabta kare. Mujhe maloom hai ke registration muft hai aur seats tasdeeq se mashroot hain.",
    privacy: "Privacy notice",
    contactWhatsApp: "WhatsApp par rabta karein",
    submitting: "Bheja ja raha hai…",
    submit: "Registration bhejein",
    successTitle: "Registration mil gayi",
    successText: (date, phone) => `Aap ki pasandeeda tareekh ${date} hai. Seat ki tasdeeq aur waqt ki tabdeeli ke liye WhatsApp ${phone} par rabta rakhein.`,
    confirmWhatsApp: "WhatsApp par tasdeeq karein",
    errors: {
      name: "Apna poora naam likhein.",
      phone: "Durust WhatsApp ya mobile number likhein.",
      sessions: "Kam az kam ek workshop chunein.",
      generic: "Registration nahi bheji ja saki. Dobara koshish karein.",
    },
    options: {
      Student: "Student",
      "Employee / Company Representative": "Mulazim / company ka numainda",
      "Homemaker / Not currently employed": "Khatoon-e-khana / filhal berozgar",
      "First time": "Pehli dafa",
      Beginner: "Bilkul naya",
      Basic: "Thora bohat",
      "Regular user": "Baqaida istemal karta/karti hoon",
      Smartphone: "Smartphone",
      Laptop: "Laptop",
      Both: "Dono",
      Neither: "Koi nahi",
    },
  },
};

const UR: WorkshopCopy = {
  metaTitle: "کراچی میں اے آئی اور انگریزی کی مفت ورکشاپس | پاکش انسٹیٹیوٹ",
  metaDescription: "پاکش انسٹیٹیوٹ کے گلشنِ اقبال کیمپس پر اے آئی اور اسمارٹ ٹولز، انگریزی بول چال اور ابلاغ، اور این ایل پی کی مفت ابتدائی ورکشاپس کے لیے رجسٹر کریں۔",
  eyebrow: "پاکش انسٹیٹیوٹ، کراچی",
  h1: "گلشنِ اقبال، کراچی میں مفت ویک اینڈ ورکشاپس",
  intro: "اے آئی ٹولز کو سمجھیں، انگریزی بولنے کی مشق کریں اور بہتر ابلاغ سیکھیں۔ تمام سیشن ابتدائی ہیں، داخلہ مفت ہے اور نشستیں محدود ہیں۔",
  everyWeekend: "ہر ہفتہ اور اتوار",
  venue: "گلشنِ اقبال کیمپس",
  address: "مین یونیورسٹی روڈ، کراچی",
  registerCta: "مفت رجسٹر کریں",
  scheduleTitle: "ورکشاپ کا شیڈول",
  timingsNote: "مجوزہ اوقات*، پاکستانی وقت",
  upcomingDates: "آنے والی تاریخیں",
  stayInTouch: "* فارم بھیجنے کے بعد نشست کی تصدیق اور وقت میں کسی تبدیلی کے لیے واٹس ایپ پر رابطہ رکھیں۔ طے شدہ سیشن سے 10 تا 15 منٹ پہلے تشریف لائیں۔",
  exploreCourses: "متعلقہ بامعاوضہ کورسز دیکھیں",
  continueTitle: "ورکشاپ کے بعد سیکھنا جاری رکھیں",
  courseInquiry: "اس کورس کے بارے میں پوچھیں",
  courseInquiryNote: "ان کورسز کی فیس ہے۔ مشاورت مفت ہے اور ادائیگی سے پہلے فیس تحریری طور پر طے ہوتی ہے۔",
  continueAi: "اے آئی پروڈکٹیویٹی اور آٹومیشن کورس",
  continueAiText: "لائیو کورس میں دستاویزات، تحقیق اور روزمرہ کام کے لیے اے آئی کا استعمال سیکھیں۔",
  continueEnglish: "بزنس انگلش اور پیشہ ورانہ ابلاغ کورس",
  continueEnglishText: "آپ کے مقصد کے مطابق تربیت میں ای میلز، انٹرویوز اور پریزنٹیشنز پر کام کریں۔",
  compareFees: "ادائیگی والے کورسز کی فیس اور مدت دیکھیں",
  sessions: {
    ai: "روزمرہ زندگی، تعلیم اور کام کے لیے اے آئی اور اسمارٹ ٹولز",
    english: "انگریزی بول چال اور ابلاغ",
    nlp: "این ایل پی کی بنیادیں اور ابلاغ کی مہارتیں",
  },
  dateLocale: "ur-PK",
  form: {
    title: "مفت رجسٹر کریں",
    intro: "ایک تاریخ اور ایک یا زیادہ ورکشاپس منتخب کریں۔ نشستیں تصدیق سے مشروط ہیں۔",
    preferredDate: "پسندیدہ تاریخ",
    sessionsLegend: "جن ورکشاپس میں شامل ہونا چاہتے ہیں",
    fullName: "پورا نام",
    age: "عمر",
    optional: "(اختیاری)",
    email: "ای میل",
    whatsapp: "واٹس ایپ / موبائل نمبر",
    organization: "کمپنی / ادارہ",
    ifApplicable: "(اگر ہو)",
    category: "آپ کس زمرے میں آتے ہیں؟",
    aiExperience: "اے آئی کا تجربہ",
    device: "آپ کون سا آلہ لا سکتے ہیں",
    learningGoal: "آپ سب سے زیادہ کیا سیکھنا چاہتے ہیں؟",
    consent: "میں اجازت دیتا/دیتی ہوں کہ پاکش انسٹیٹیوٹ اس ورکشاپ اور متعلقہ تعلیمی مواقع کے بارے میں مجھ سے رابطہ کرے۔ مجھے معلوم ہے کہ رجسٹریشن مفت ہے اور نشستیں تصدیق سے مشروط ہیں۔",
    privacy: "رازداری کا نوٹس",
    contactWhatsApp: "واٹس ایپ پر رابطہ کریں",
    submitting: "بھیجی جا رہی ہے…",
    submit: "رجسٹریشن بھیجیں",
    successTitle: "رجسٹریشن موصول ہو گئی",
    successText: (date, phone) => `آپ کی پسندیدہ تاریخ ${date} ہے۔ نشست کی تصدیق اور وقت کی تبدیلی کے لیے واٹس ایپ ${phone} پر رابطہ رکھیں۔`,
    confirmWhatsApp: "واٹس ایپ پر تصدیق کریں",
    errors: {
      name: "اپنا پورا نام لکھیں۔",
      phone: "درست واٹس ایپ یا موبائل نمبر لکھیں۔",
      sessions: "کم از کم ایک ورکشاپ منتخب کریں۔",
      generic: "رجسٹریشن نہیں بھیجی جا سکی۔ دوبارہ کوشش کریں۔",
    },
    options: {
      Student: "طالب علم",
      "Employee / Company Representative": "ملازم / کمپنی کا نمائندہ",
      "Homemaker / Not currently employed": "خاتونِ خانہ / فی الحال بے روزگار",
      "First time": "پہلی بار",
      Beginner: "بالکل نیا",
      Basic: "تھوڑا بہت",
      "Regular user": "باقاعدہ استعمال کرتا/کرتی ہوں",
      Smartphone: "اسمارٹ فون",
      Laptop: "لیپ ٹاپ",
      Both: "دونوں",
      Neither: "کوئی نہیں",
    },
  },
};

export const WORKSHOP_COPY: Record<Locale, WorkshopCopy> = { en: EN, rur: RUR, ur: UR };

export function formatWorkshopDayLocalized(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(WORKSHOP_COPY[locale].dateLocale, {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    numberingSystem: "latn",
  }).format(new Date(date));
}
