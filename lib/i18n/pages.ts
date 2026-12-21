/**
 * Translated copy for Women's Empowerment, student help and policy summaries.
 * Policy summaries are informational; the English Terms and Payment &
 * Cancellation Policy remain the binding text.
 */

import type { Locale } from "./config";

type L = Exclude<Locale, "en">;

export interface SectionList {
  title: string;
  items: string[];
}

export interface WomensEmpowermentCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  purpose: string;
  activities: { title: string; description: string }[];
  getInvolved: string;
  gatheringCta: string;
  publicWorkshops: string;
  feeSupportTitle: string;
  feeSupportIntro: string;
  eligibility: string[];
  feeSupportCta: string;
  /** The detailed fee-support form stays in English so staff review identical answers. */
  feeSupportFormNote: string;
}

export interface HelpCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: SectionList[];
  englishGuide: string;
}

export interface PolicyCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  bindingNote: string;
  sections: SectionList[];
  readFull: string;
}

export const WE_COPY: Record<L, WomensEmpowermentCopy> = {
  rur: {
    metaTitle: "Khawateen ke liye Digital Skills aur Empowerment Program, Karachi | Pakish Institute",
    metaDescription: "Mehnat kash khawateen ke liye gatherings, skills workshops, mentorship aur mehdood, zaroorat par mabni fees support.",
    h1: "Karachi mein Khawateen ke liye Digital Skills aur Empowerment Program",
    intro: "Gulshan-e-Iqbal mein Pakish Institute ke zariye digital skills workshops, mentorship aur career rehnumai hasil karein. Agli gathering ke bare mein jaanne ke liye apni dilchaspi darj karein.",
    purpose: "Women's Empowerment program mein community gatherings, orientation sessions, skills workshops, mentorship aur career rehnumai shamil hain. Saath hi un khawateen ke liye mehdood fees support ka raasta bhi hai jinhein commercial courses mein shamil hone ke liye maali madad chahiye. Har darkhwast ka alag jaiza liya jata hai.",
    activities: [
      { title: "Community gatherings", description: "Orientation sessions aur mulaqatein jin ka focus aitmaad, career ki simt aur tech aur digital kaam mein agle amli qadmon par hota hai." },
      { title: "Skills workshops", description: "Digital literacy, AI tools, portfolio banane aur professional communication par markooz sessions." },
      { title: "Mentorship aur rehnumai", description: "Pakish Group ke mentors se feedback, jawab dehi aur haqeeqat pasand career planning." },
      { title: "Zaroorat par mabni fees support", description: "Mehdood seats ahal khawateen ke liye alag jaize ke baad dastiyab ho sakti hain. Support zaroorat, ahliyat aur dastiyab wasail par munhasir hai." },
    ],
    getInvolved: "Shamil hon",
    gatheringCta: "Agli gathering ke liye dilchaspi darj karein",
    publicWorkshops: "Sab ke liye muft AI aur English workshops ki tareekhein dekhein",
    feeSupportTitle: "Zaroorat par mabni fees support",
    feeSupportIntro: "Fees support mehdood hai aur jaize se mashroot hai, is ki zamanat nahi. Darkhwast dene se pehle ye sharait dekh lein:",
    eligibility: [
      "Aap ek khatoon hain jo Pakish Institute ke courses ke zariye practical digital skills seekhna chahti hain.",
      "Aap samajhti hain ke fees support mehdood, zaroorat par mabni aur jaize se mashroot hai.",
      "Aap apne halaat ke bare mein durust maloomat de sakti hain aur privacy notice ke mutabiq jaize ke amal par raazi hain.",
      "Aap maanti hain ke manzoor shuda support sirf course fees par laagu hai, jaisa admissions team tasdeeq kare.",
    ],
    feeSupportCta: "Fees support ke jaize ki darkhwast karein",
    feeSupportFormNote: "Fees support ka tafseeli form abhi English mein hai. Aap jawab Roman Urdu ya Urdu mein bhi likh sakti hain. Form bharne mein madad chahiye to WhatsApp par muft counselling lein.",
  },
  ur: {
    metaTitle: "خواتین کے لیے ڈیجیٹل مہارتیں اور بااختیاری پروگرام، کراچی | پاکش انسٹیٹیوٹ",
    metaDescription: "خواتین کے لیے اجتماعات، مہارتوں کی ورکشاپس، رہنمائی اور محدود، ضرورت پر مبنی فیس معاونت۔",
    h1: "کراچی میں خواتین کے لیے ڈیجیٹل مہارتیں اور بااختیاری پروگرام",
    intro: "گلشنِ اقبال میں پاکش انسٹیٹیوٹ کے ذریعے ڈیجیٹل مہارتوں کی ورکشاپس، رہنمائی اور کیریئر مشاورت حاصل کریں۔ اگلے اجتماع کے بارے میں جاننے کے لیے اپنی دلچسپی درج کریں۔",
    purpose: "خواتین کو بااختیار بنانے کے پروگرام میں کمیونٹی اجتماعات، تعارفی سیشن، مہارتوں کی ورکشاپس، رہنمائی اور کیریئر مشاورت شامل ہیں۔ ساتھ ہی اُن خواتین کے لیے محدود فیس معاونت کا راستہ بھی ہے جنہیں کمرشل کورسز میں شامل ہونے کے لیے مالی مدد درکار ہو۔ ہر درخواست کا الگ جائزہ لیا جاتا ہے۔",
    activities: [
      { title: "کمیونٹی اجتماعات", description: "تعارفی سیشن اور ملاقاتیں جن کا مرکز اعتماد، کیریئر کی سمت اور ٹیک و ڈیجیٹل کام میں اگلے عملی قدم ہیں۔" },
      { title: "مہارتوں کی ورکشاپس", description: "ڈیجیٹل خواندگی، اے آئی ٹولز، پورٹ فولیو سازی اور پیشہ ورانہ ابلاغ پر مرکوز سیشن۔" },
      { title: "رہنمائی اور مشاورت", description: "پاکش گروپ کے رہنماؤں سے آراء، جواب دہی اور حقیقت پسندانہ کیریئر منصوبہ بندی۔" },
      { title: "ضرورت پر مبنی فیس معاونت", description: "اہل خواتین کے لیے انفرادی جائزے کے بعد محدود نشستیں دستیاب ہو سکتی ہیں۔ معاونت ضرورت، اہلیت اور دستیاب وسائل پر منحصر ہے۔" },
    ],
    getInvolved: "شامل ہوں",
    gatheringCta: "اگلے اجتماع کے لیے دلچسپی درج کریں",
    publicWorkshops: "سب کے لیے مفت اے آئی اور انگریزی ورکشاپس کی تاریخیں دیکھیں",
    feeSupportTitle: "ضرورت پر مبنی فیس معاونت",
    feeSupportIntro: "فیس معاونت محدود ہے اور جائزے سے مشروط ہے، اس کی ضمانت نہیں۔ درخواست دینے سے پہلے یہ شرائط دیکھ لیں:",
    eligibility: [
      "آپ ایک خاتون ہیں جو پاکش انسٹیٹیوٹ کے کورسز کے ذریعے عملی ڈیجیٹل مہارتیں سیکھنا چاہتی ہیں۔",
      "آپ سمجھتی ہیں کہ فیس معاونت محدود، ضرورت پر مبنی اور جائزے سے مشروط ہے۔",
      "آپ اپنے حالات کے بارے میں درست معلومات دے سکتی ہیں اور رازداری کے نوٹس کے مطابق جائزے کے عمل پر رضامند ہیں۔",
      "آپ مانتی ہیں کہ منظور شدہ معاونت صرف کورس فیس پر لاگو ہوتی ہے، جیسا کہ داخلہ ٹیم تصدیق کرے۔",
    ],
    feeSupportCta: "فیس معاونت کے جائزے کی درخواست کریں",
    feeSupportFormNote: "فیس معاونت کا تفصیلی فارم ابھی انگریزی میں ہے۔ آپ جوابات اردو یا رومن اردو میں بھی لکھ سکتی ہیں۔ فارم پُر کرنے میں مدد چاہیے تو واٹس ایپ پر مفت مشاورت لیں۔",
  },
};

export const HELP_COPY: Record<L, HelpCopy> = {
  rur: {
    metaTitle: "Students ke liye Rehnumai | Pakish Institute",
    metaDescription: "Course chunne, apply karne, fees ki tasdeeq, payment aur Academy access tak ka poora tareeqa, aasaan Roman Urdu mein.",
    h1: "Students ke liye rehnumai",
    intro: "Pakish Institute mein course chunne se le kar seekhna shuru karne tak har qadam yahan aasaan alfaaz mein diya gaya hai.",
    sections: [
      { title: "1. Course chunein", items: ["Courses ka safha dekhein ya WhatsApp par muft counselling lein.", "Seekhne ka tareeqa tay karein: 1-to-1, chhota group, team training ya campus (darkhwast par).", "Website par di gayi fees andaazan hai; aakhri fees likhit offer mein tay hoti hai."] },
      { title: "2. Apply karein", items: ["Admission form bharein ya WhatsApp par apni tafseel bhejein. Kisi invitation ki zaroorat nahi.", "Apply karna muft hai aur ye khareedari nahi."] },
      { title: "3. Counselling aur plan", items: ["Hamari team call ya message ke zariye aap se course, tareeqa, platform aur schedule tay karti hai."] },
      { title: "4. Likhit fees offer", items: ["Payment se pehle aap ko tareekh ke saath offer milta hai jis mein aakhri fees aur policy version hota hai.", "Offer ko likhit tor par qubool karne ke baad hi payment karein."] },
      { title: "5. Payment aur proof", items: ["Sirf offer mein diye gaye account par payment karein.", "Screenshot ya receipt bhejna verification nahi; staff tasdeeq ke baad hi enrollment karta hai."] },
      { title: "6. Seekhna shuru karein", items: ["Tasdeeq ke baad aap ko class schedule aur Academy (academy.pakish.org) ka access milta hai.", "Paid 1-to-1 aur group packages mein @pakish.org Google Workspace account bhi milta hai."] },
      { title: "Madad aur rabta", items: ["WhatsApp: +92 300 8222456", "Email: admin@pakish.org · Receipts: billing@pakish.org"] },
    ],
    englishGuide: "Mukammal Student Guide (English)",
  },
  ur: {
    metaTitle: "طلبہ کے لیے رہنمائی | پاکش انسٹیٹیوٹ",
    metaDescription: "کورس منتخب کرنے، اپلائی کرنے، فیس کی تصدیق، ادائیگی اور اکیڈمی تک رسائی کا پورا طریقہ، آسان اردو میں۔",
    h1: "طلبہ کے لیے رہنمائی",
    intro: "پاکش انسٹیٹیوٹ میں کورس منتخب کرنے سے لے کر سیکھنا شروع کرنے تک ہر قدم یہاں آسان الفاظ میں دیا گیا ہے۔",
    sections: [
      { title: "1. کورس منتخب کریں", items: ["کورسز کا صفحہ دیکھیں یا واٹس ایپ پر مفت مشاورت لیں۔", "سیکھنے کا طریقہ طے کریں: ون ٹو ون، چھوٹا گروپ، ٹیم ٹریننگ یا کیمپس (درخواست پر)۔", "ویب سائٹ پر دی گئی فیس اندازاً ہے؛ حتمی فیس تحریری آفر میں طے ہوتی ہے۔"] },
      { title: "2. اپلائی کریں", items: ["داخلہ فارم پُر کریں یا واٹس ایپ پر اپنی تفصیل بھیجیں۔ کسی دعوت نامے کی ضرورت نہیں۔", "اپلائی کرنا مفت ہے اور یہ خریداری نہیں۔"] },
      { title: "3. مشاورت اور منصوبہ", items: ["ہماری ٹیم کال یا پیغام کے ذریعے آپ کے ساتھ کورس، طریقہ، پلیٹ فارم اور شیڈول طے کرتی ہے۔"] },
      { title: "4. تحریری فیس آفر", items: ["ادائیگی سے پہلے آپ کو تاریخ کے ساتھ آفر ملتی ہے جس میں حتمی فیس اور پالیسی ورژن درج ہوتا ہے۔", "آفر کو تحریری طور پر قبول کرنے کے بعد ہی ادائیگی کریں۔"] },
      { title: "5. ادائیگی اور ثبوت", items: ["صرف آفر میں دیے گئے اکاؤنٹ پر ادائیگی کریں۔", "اسکرین شاٹ یا رسید بھیجنا تصدیق نہیں؛ عملہ تصدیق کے بعد ہی داخلہ مکمل کرتا ہے۔"] },
      { title: "6. سیکھنا شروع کریں", items: ["تصدیق کے بعد آپ کو کلاس شیڈول اور اکیڈمی (academy.pakish.org) تک رسائی ملتی ہے۔", "ادائیگی والے ون ٹو ون اور گروپ پیکجز میں @pakish.org گوگل ورک اسپیس اکاؤنٹ بھی ملتا ہے۔"] },
      { title: "مدد اور رابطہ", items: ["واٹس ایپ: ⁦+92 300 8222456⁩", "ای میل: admin@pakish.org · رسیدیں: billing@pakish.org"] },
    ],
    englishGuide: "مکمل اسٹوڈنٹ گائیڈ (انگریزی)",
  },
};

export const TERMS_COPY: Record<L, PolicyCopy> = {
  rur: {
    metaTitle: "Training ki Sharait (khulasa) | Pakish Institute",
    metaDescription: "Pakish Institute ki training sharait ka aasaan Roman Urdu khulasa. Qanooni tor par English version laagu hai.",
    h1: "Training ki sharait: aasaan khulasa",
    bindingNote: "Ye sirf samajhne ke liye khulasa hai. Qanooni tor par English Terms of Training (version 2026-11-29) laagu hain.",
    sections: [
      { title: "Admission aur enrollment", items: ["Admission form bharna muft hai; is se seat, invoice ya Academy account nahi banta.", "Enrollment tab hota hai jab aap tareekh wala likhit fees offer qubool karein aur Pakish payment ki tasdeeq kare."] },
      { title: "Fees", items: ["Website par fees andaazan hai, aakhri nahi. Aakhri fees tareeqe, muddat, group ke size aur zaroorat ke mutabiq kam ya zyada ho sakti hai."] },
      { title: "Training ke tareeqe", items: ["1-to-1 live online, chhota group live online, team/idaare ki training, ya darkhwast par campus. Jo tareeqa laagu hai wo offer mein likha hota hai.", "Group mein per person fees group ke tay size par mabni hai; agar shuru hone se pehle group chhota ho jaye to fees dobara batayi ja sakti hai.", "Classes Google Meet par hoti hain jab tak offer mein koi aur platform (jaise Zoom) na likha ho. Recording sirf tab, jab offer mein likha ho."] },
      { title: "@pakish.org Workspace account", items: ["Agar offer mein shamil ho to Pakish aap ke liye Google Workspace account banata hai. Ye Pakish ki milkiyat hai, sirf seekhne ke liye hai, aur offer mein di gayi muddat (aam tor par course + 30 din) tak chalta hai.", "Muddat khatam hone se pehle apni files mehfooz kar lein; us ke baad account band aur delete ho sakta hai."] },
      { title: "Refund", items: ["Payment ke baad irada badalne, waqt ke masle, class chhootne ya apni taraf se cancel karne par fees wapas nahi hoti.", "Agar Pakish wada ki gayi training na de, ghalat bayani kare ya naqis service de to qanoon ke mutabiq aap ke huqooq barqarar rehte hain."] },
      { title: "Doosri baatein", items: ["Hum naukri, aamdani ya kisi accreditation ki zamanat nahi dete.", "Sawal ya shikayat ke liye: admin@pakish.org"] },
    ],
    readFull: "Mukammal Terms of Training (English) parhein",
  },
  ur: {
    metaTitle: "تربیت کی شرائط (خلاصہ) | پاکش انسٹیٹیوٹ",
    metaDescription: "پاکش انسٹیٹیوٹ کی تربیتی شرائط کا آسان اردو خلاصہ۔ قانونی طور پر انگریزی نسخہ لاگو ہے۔",
    h1: "تربیت کی شرائط: آسان خلاصہ",
    bindingNote: "یہ صرف سمجھنے کے لیے خلاصہ ہے۔ قانونی طور پر انگریزی Terms of Training (ورژن 2026-11-29) لاگو ہیں۔",
    sections: [
      { title: "داخلہ اور اندراج", items: ["داخلہ فارم پُر کرنا مفت ہے؛ اس سے نشست، انوائس یا اکیڈمی اکاؤنٹ نہیں بنتا۔", "اندراج تب ہوتا ہے جب آپ تاریخ والی تحریری فیس آفر قبول کریں اور پاکش ادائیگی کی تصدیق کرے۔"] },
      { title: "فیس", items: ["ویب سائٹ پر فیس اندازاً ہے، حتمی نہیں۔ حتمی فیس طریقے، مدت، گروپ کے سائز اور ضرورت کے مطابق کم یا زیادہ ہو سکتی ہے۔"] },
      { title: "تربیت کے طریقے", items: ["ون ٹو ون لائیو آن لائن، چھوٹا گروپ لائیو آن لائن، ٹیم/ادارے کی تربیت، یا درخواست پر کیمپس۔ جو طریقہ لاگو ہے وہ آفر میں درج ہوتا ہے۔", "گروپ میں فی کس فیس گروپ کے طے شدہ سائز پر مبنی ہے؛ اگر آغاز سے پہلے گروپ چھوٹا ہو جائے تو فیس دوبارہ بتائی جا سکتی ہے۔", "کلاسز گوگل میٹ پر ہوتی ہیں جب تک آفر میں کوئی اور پلیٹ فارم (جیسے زوم) درج نہ ہو۔ ریکارڈنگ صرف تب، جب آفر میں لکھا ہو۔"] },
      { title: "@pakish.org ورک اسپیس اکاؤنٹ", items: ["اگر آفر میں شامل ہو تو پاکش آپ کے لیے گوگل ورک اسپیس اکاؤنٹ بناتا ہے۔ یہ پاکش کی ملکیت ہے، صرف سیکھنے کے لیے ہے، اور آفر میں دی گئی مدت (عموماً کورس + 30 دن) تک چلتا ہے۔", "مدت ختم ہونے سے پہلے اپنی فائلیں محفوظ کر لیں؛ اس کے بعد اکاؤنٹ بند اور حذف ہو سکتا ہے۔"] },
      { title: "رقم کی واپسی", items: ["ادائیگی کے بعد ارادہ بدلنے، وقت کے مسئلے، کلاس چھوٹنے یا اپنی طرف سے منسوخی پر فیس واپس نہیں ہوتی۔", "اگر پاکش وعدہ کی گئی تربیت نہ دے، غلط بیانی کرے یا ناقص خدمت دے تو قانون کے مطابق آپ کے حقوق برقرار رہتے ہیں۔"] },
      { title: "دیگر باتیں", items: ["ہم ملازمت، آمدنی یا کسی منظوری کی ضمانت نہیں دیتے۔", "سوال یا شکایت کے لیے: admin@pakish.org"] },
    ],
    readFull: "مکمل Terms of Training (انگریزی) پڑھیں",
  },
};

export const REFUND_COPY: Record<L, PolicyCopy> = {
  rur: {
    metaTitle: "Payment aur Cancellation Policy (khulasa) | Pakish Institute",
    metaDescription: "Payment aur cancellation policy ka aasaan Roman Urdu khulasa. Qanooni tor par English version laagu hai.",
    h1: "Payment aur cancellation policy: aasaan khulasa",
    bindingNote: "Ye sirf samajhne ke liye khulasa hai. Qanooni tor par English Payment & Cancellation Policy (version 2026-11-29) laagu hai.",
    sections: [
      { title: "Bunyadi usool (payment se pehle parhein)", items: ["Course fees learner ke irada badalne, waqt ke masle, class chhootne ya payment ke baad cancel karne par wapas nahi hoti, chahe classes shuru na hui hon.", "Ye qanoon ke tehat aap ke kisi haq ko khatam nahi karta, agar Pakish wada ki gayi training na de, ghalat bayani kare ya naqis service de."] },
      { title: "Transfer aur reschedule", items: ["Pakish apni marzi se kisi doosri class, group ya course mein transfer ki peshkash kar sakta hai. Transfer naqad wapsi nahi hai."] },
      { title: "Agar Pakish cancel kare", items: ["Agar Pakish training cancel kare ya tay shuda training na de sake to aap ko qanoon ke mutabiq hal diya jayega."] },
      { title: "Group training", items: ["Group mein per person fees group ke tay size par mabni hai. Agar shuru hone se pehle group chhota ho jaye to naya offer diya ja sakta hai.", "Kisi ek learner ke group chhorne se baqi learners ki fees naye likhit offer ke baghair nahi barhti."] },
      { title: "Payment proof", items: ["Screenshot ya receipt bhejna verification nahi hai. Enrollment staff ki tasdeeq ke baad hota hai."] },
    ],
    readFull: "Mukammal Payment & Cancellation Policy (English) parhein",
  },
  ur: {
    metaTitle: "ادائیگی اور منسوخی کی پالیسی (خلاصہ) | پاکش انسٹیٹیوٹ",
    metaDescription: "ادائیگی اور منسوخی کی پالیسی کا آسان اردو خلاصہ۔ قانونی طور پر انگریزی نسخہ لاگو ہے۔",
    h1: "ادائیگی اور منسوخی کی پالیسی: آسان خلاصہ",
    bindingNote: "یہ صرف سمجھنے کے لیے خلاصہ ہے۔ قانونی طور پر انگریزی Payment & Cancellation Policy (ورژن 2026-11-29) لاگو ہے۔",
    sections: [
      { title: "بنیادی اصول (ادائیگی سے پہلے پڑھیں)", items: ["کورس فیس سیکھنے والے کے ارادہ بدلنے، وقت کے مسئلے، کلاس چھوٹنے یا ادائیگی کے بعد منسوخی پر واپس نہیں ہوتی، چاہے کلاسز شروع نہ ہوئی ہوں۔", "یہ قانون کے تحت آپ کے کسی حق کو ختم نہیں کرتا، اگر پاکش وعدہ کی گئی تربیت نہ دے، غلط بیانی کرے یا ناقص خدمت دے۔"] },
      { title: "منتقلی اور ری شیڈول", items: ["پاکش اپنی صوابدید پر کسی دوسری کلاس، گروپ یا کورس میں منتقلی کی پیشکش کر سکتا ہے۔ منتقلی نقد واپسی نہیں ہے۔"] },
      { title: "اگر پاکش منسوخ کرے", items: ["اگر پاکش تربیت منسوخ کرے یا طے شدہ تربیت فراہم نہ کر سکے تو آپ کو قانون کے مطابق حل دیا جائے گا۔"] },
      { title: "گروپ تربیت", items: ["گروپ میں فی کس فیس گروپ کے طے شدہ سائز پر مبنی ہے۔ اگر آغاز سے پہلے گروپ چھوٹا ہو جائے تو نئی آفر دی جا سکتی ہے۔", "کسی ایک فرد کے گروپ چھوڑنے سے باقی افراد کی فیس نئی تحریری آفر کے بغیر نہیں بڑھتی۔"] },
      { title: "ادائیگی کا ثبوت", items: ["اسکرین شاٹ یا رسید بھیجنا تصدیق نہیں ہے۔ اندراج عملے کی تصدیق کے بعد ہوتا ہے۔"] },
    ],
    readFull: "مکمل Payment & Cancellation Policy (انگریزی) پڑھیں",
  },
};
