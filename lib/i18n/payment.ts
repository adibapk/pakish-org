/**
 * Payment Methods page copy. Only explanatory text is translated: account
 * titles, numbers, IBANs, TILL IDs, dial codes, emails, QR images and
 * Payoneer's own menu path stay exactly as in lib/payment-methods.ts.
 */

import { NO_CHANGE_OF_MIND_CORE } from "@/lib/legal/policy-meta";
import { STUDENT_PAYMENT_STEPS } from "@/lib/payment-methods";
import type { Locale } from "./config";

export interface MethodCopy {
  title: string;
  badge: string;
  description: string;
  note: string;
  qrCaption: string;
  qrAlt: string;
  downloadAria: string;
  /** English field label → translated label. */
  labels: Record<string, string>;
  /** Explanatory (non-copyable) English value → translated value. */
  values?: Record<string, string>;
}

export interface PaymentCopy {
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  home: string;
  eyebrow: string;
  h1: string;
  introLead: string;
  introStrong: string;
  introTail: string;
  confirmWhatsapp: string;
  apply: string;
  tipLabel: string;
  tip: string;
  policyTitle: string;
  policyBefore: string;
  policyAfter: string;
  noChangeOfMind: string;
  englishBinding: string;
  terms: string;
  refund: string;
  studentGuide: string;
  channelsTitle: string;
  channelsIntro: string;
  paymentDetails: string;
  scanToPay: string;
  downloadQr: string;
  copy: string;
  copied: string;
  copyAria: string;
  methods: Record<string, MethodCopy>;
  payoneer: {
    title: string;
    description: string;
    international: string;
    manual: string;
    sendTitle: string;
    recipientEmail: string;
    paymentPath: string;
    reference: string;
    referenceHint: string;
    confirmation: string;
    confirmationHint: string;
    verifyNote: string;
    confirmCta: string;
    requestTitle: string;
    requestText: string;
    requestCta: string;
    email: string;
    manualNote: string;
  };
  stepsTitle: string;
  stepsIntro: string;
  steps: { title: string; body: string }[];
  confirmationTitle: string;
  confirmationIntro: string;
  whatsappPrimary: string;
  email: string;
  preferred: string;
  alternative: string;
  sendScreenshot: string;
  backToAdmission: string;
}

const EN: PaymentCopy = {
  metaTitle: "Course Fee Payment Methods | Pakish Institute",
  metaDescription:
    "Informational Pakish Institute fee channels (Meezan Bank, JazzCash, PayPal, Payoneer). Pay only after staff confirms your amount, then share proof for review.",
  breadcrumb: "Payment Methods",
  home: "Home",
  eyebrow: "Admission & Fees",
  h1: "Course Fee Payment Methods",
  introLead: "This page is for ",
  introStrong: "Pakish Institute course fee payments only",
  introTail: ". Choose a method below, then share your payment confirmation so we can verify admission.",
  confirmWhatsapp: "Confirm payment on WhatsApp",
  apply: "Apply for admission",
  tipLabel: "For students:",
  tip: "Use any verified method below for course fees. After paying, share your screenshot so the team can verify and confirm your admission. Uploading proof is not payment verification.",
  policyTitle: "Read before you pay",
  policyBefore:
    "Pay only after you have a dated written fee offer from Pakish staff that states your exact amount, course or session details, and policy version ",
  policyAfter: ". Public QR codes and account details below are informational channels—not an invoice by themselves.",
  noChangeOfMind: NO_CHANGE_OF_MIND_CORE,
  englishBinding: "",
  terms: "Terms of Training",
  refund: "Payment & Cancellation Policy",
  studentGuide: "Student Guide",
  channelsTitle: "Choose Your Payment Method",
  channelsIntro:
    "Use these verified channels for your Pakish Institute course fees. Bank transfer and JazzCash are typically the fastest options in Pakistan.",
  paymentDetails: "Payment details",
  scanToPay: "Scan to pay",
  downloadQr: "Download QR",
  copy: "Copy",
  copied: "Copied",
  copyAria: "Copy",
  methods: {},
  payoneer: {
    title: "Payoneer International Payment",
    description:
      "Pay through your existing Payoneer account or ask Pakish Institute to issue a secure payment request for your course fee.",
    international: "International",
    manual: "Manual Verification",
    sendTitle: "Send from your Payoneer account",
    recipientEmail: "Recipient email",
    paymentPath: "Payment path",
    reference: "Reference",
    referenceHint: "Enter your student name and course in the payment description",
    confirmation: "Confirmation",
    confirmationHint: "Send the Transaction ID and receipt on WhatsApp or email",
    verifyNote:
      "Before confirming, verify the recipient details shown by Payoneer. This option is available only when your Payoneer account supports payments to another Payoneer account.",
    confirmCta: "Send payment confirmation on WhatsApp",
    requestTitle: "Ask for a secure Payoneer request",
    requestText:
      "Send your student name, course, amount, currency, and payer email. We will issue a fee-specific Payoneer payment request.",
    requestCta: "Request via WhatsApp",
    email: "Email",
    manualNote:
      "Payoneer payments are manually verified. Please provide the Transaction ID and receipt. Admission is confirmed after verification.",
  },
  stepsTitle: "Student Payment Instructions",
  stepsIntro: "Pay only after staff confirms your fee. Proof upload is not automatic verification.",
  steps: STUDENT_PAYMENT_STEPS.map((step) => ({ title: step.title, body: step.body })),
  confirmationTitle: "Payment Confirmation",
  confirmationIntro:
    "After paying your course fee, share the payment screenshot with our team. We will verify and confirm your admission.",
  whatsappPrimary: "WhatsApp (primary)",
  email: "Email",
  preferred: "Preferred:",
  alternative: "Alternative:",
  sendScreenshot: "Send screenshot on WhatsApp",
  backToAdmission: "Back to admission form",
};

const RUR: PaymentCopy = {
  metaTitle: "Course Fees Payment ke Tareeqe | Pakish Institute",
  metaDescription:
    "Pakish Institute ki fees ke maloomati channels (Meezan Bank, JazzCash, PayPal, Payoneer). Staff se raqam confirm hone ke baad hi payment karein, phir saboot bhejein.",
  breadcrumb: "Payment ke tareeqe",
  home: "Home",
  eyebrow: "Admission aur fees",
  h1: "Course fees ki payment ke tareeqe",
  introLead: "Yeh page ",
  introStrong: "sirf Pakish Institute ki course fees ki payment ke liye",
  introTail: " hai. Neeche se koi tareeqa chunein, phir payment ka saboot bhejein taa ke hum admission confirm kar sakein.",
  confirmWhatsapp: "WhatsApp par payment confirm karein",
  apply: "Admission ke liye apply karein",
  tipLabel: "Students ke liye:",
  tip: "Course fees ke liye neeche diya gaya koi bhi tasdeeq shuda tareeqa istemal karein. Payment ke baad screenshot bhejein taa ke team tasdeeq kar ke admission confirm kare. Saboot upload karna payment ki tasdeeq nahi hai.",
  policyTitle: "Payment se pehle zaroor parhein",
  policyBefore:
    "Payment sirf tab karein jab Pakish staff ki taraf se aap ke paas tareekh wali likhi hui fee offer ho jis mein aap ki exact raqam, course ya session ki tafseel aur policy version ",
  policyAfter: " likha ho. Neeche diye gaye QR codes aur account details sirf maloomati channels hain, khud invoice nahi.",
  noChangeOfMind:
    "Course fees learner ke irada badalne, waqt ke masle, class chhootne ya payment ke baad cancel karne par wapas nahi hoti. Yeh qanoon ke tehat aap ke kisi haq ko khatam nahi karta agar Pakish Institute tay shuda training na de, us ke baare mein ghalat bayani kare ya naqis service de.",
  englishBinding: "Terms aur policies ka English version hi qanooni tor par laagu hai.",
  terms: "Training ki Terms",
  refund: "Payment aur Cancellation Policy",
  studentGuide: "Student Guide (English)",
  channelsTitle: "Payment ka tareeqa chunein",
  channelsIntro:
    "Pakish Institute ki course fees ke liye yeh tasdeeq shuda channels istemal karein. Pakistan mein bank transfer aur JazzCash aam tor par sab se tez hain.",
  paymentDetails: "Payment ki tafseel",
  scanToPay: "Scan kar ke pay karein",
  downloadQr: "QR download karein",
  copy: "Copy",
  copied: "Copy ho gaya",
  copyAria: "Copy karein",
  methods: {
    "meezan-bank": {
      title: "Meezan Bank Transfer",
      badge: "Bank transfer",
      description: "Seedha bank transfer — badi course fees ki payment ke liye munasib.",
      note: "Meezan Mobile Banking se PAKISH GROUP-1445 ko scan kar ke pay karein.",
      qrCaption: "Meezan Bank se pay karne ke liye scan karein.",
      qrAlt: "Pakish Group ki course fees ke liye Meezan Bank ka QR code",
      downloadAria: "Meezan Bank ka QR code download karein",
      labels: { "Account Title": "Account Title", "Account No.": "Account No.", IBAN: "IBAN" },
    },
    "jazzcash-raast": {
      title: "JazzCash / Raast",
      badge: "Mobile wallet",
      description: "JazzCash app se ya kisi bhi mobile par *786*0# dial kar ke fauran pay karein.",
      note: "JazzCash App → Send Money → Pay to TILL istemal karein, ya *786*0# dial karein.",
      qrCaption: "JazzCash / Raast se pay karne ke liye scan karein ya TILL ID 980805031 istemal karein.",
      qrAlt: "Pakish Group ki course fees ke liye JazzCash aur Raast ka QR code",
      downloadAria: "JazzCash Raast ka QR code download karein",
      labels: { "Account Title": "Account Title", "TILL ID": "TILL ID", "Dial code": "Dial code" },
    },
    paypal: {
      title: "PayPal Payment",
      badge: "International",
      description: "PayPal se mehfooz payment — bairoon-e-mulk se USD mein fees dene ke liye mufeed.",
      note: "PayPal se payment ke baad student ke naam aur course ke saath receipt bhejein taa ke hum admission confirm kar sakein.",
      qrCaption: "PayPal se pay karne ke liye scan karein.",
      qrAlt: "Pakish ki course fees ke liye PayPal ka QR code",
      downloadAria: "PayPal ka QR code download karein",
      labels: { "Payment Method": "Payment ka tareeqa", "Best For": "Kis ke liye behtar", "After payment": "Payment ke baad" },
      values: {
        "International fee payments": "Bairoon-e-mulk se fees ki payment",
        "Send screenshot to WhatsApp or billing email": "Screenshot WhatsApp ya billing email par bhejein",
      },
    },
  },
  payoneer: {
    title: "Payoneer International Payment",
    description:
      "Apne mojooda Payoneer account se pay karein, ya Pakish Institute se apni course fees ke liye mehfooz payment request bhejne ko kahein.",
    international: "International",
    manual: "Manual tasdeeq",
    sendTitle: "Apne Payoneer account se bhejein",
    recipientEmail: "Recipient email",
    paymentPath: "Payment ka raasta (Payoneer app)",
    reference: "Reference",
    referenceHint: "Payment description mein student ka naam aur course likhein",
    confirmation: "Tasdeeq",
    confirmationHint: "Transaction ID aur receipt WhatsApp ya email par bhejein",
    verifyNote:
      "Confirm karne se pehle Payoneer par dikhayi gayi recipient ki tafseel check karein. Yeh option sirf tab dastyab hai jab aap ka Payoneer account doosre Payoneer account ko payment ki ijazat deta ho.",
    confirmCta: "WhatsApp par payment ki tasdeeq bhejein",
    requestTitle: "Mehfooz Payoneer request maangein",
    requestText:
      "Apna naam, course, raqam, currency aur pay karne wale ki email bhejein. Hum aap ki fees ke liye makhsoos Payoneer payment request bhejenge.",
    requestCta: "WhatsApp par request karein",
    email: "Email",
    manualNote:
      "Payoneer payments ki tasdeeq haath se ki jati hai. Transaction ID aur receipt zaroor dein. Admission tasdeeq ke baad confirm hota hai.",
  },
  stepsTitle: "Students ke liye payment ki hidayat",
  stepsIntro: "Staff se fees confirm hone ke baad hi payment karein. Saboot upload karna khud-ba-khud tasdeeq nahi.",
  steps: [
    { title: "Fees ki tasdeeq ka intezar karein", body: "Payment sirf tab karein jab Pakish staff aap ki course fees aur payment ki hidayat confirm kar de." },
    { title: "Confirm shuda course fees pay karein", body: "Confirm shuda raqam ke liye diye gaye tareeqon mein se koi ek istemal karein." },
    { title: "Payment ka saboot bhejein", body: "Payment ka screenshot ya receipt WhatsApp ya email par bhejein. Saboot bhejna khud-ba-khud tasdeeq nahi hai." },
    { title: "Tasdeeq aur agle qadam", body: "Hamari team payment ki tasdeeq karti hai, phir enrollment aur Academy access tayyar hone par confirm karti hai." },
  ],
  confirmationTitle: "Payment ki tasdeeq",
  confirmationIntro:
    "Course fees pay karne ke baad payment ka screenshot hamari team ko bhejein. Hum tasdeeq kar ke aap ka admission confirm karenge.",
  whatsappPrimary: "WhatsApp (pehli tarjeeh)",
  email: "Email",
  preferred: "Tarjeehi:",
  alternative: "Mutabadil:",
  sendScreenshot: "WhatsApp par screenshot bhejein",
  backToAdmission: "Admission form par wapas",
};

const UR: PaymentCopy = {
  metaTitle: "کورس فیس کی ادائیگی کے طریقے | پاکش انسٹیٹیوٹ",
  metaDescription:
    "پاکش انسٹیٹیوٹ کی فیس کے معلوماتی ذرائع (میزان بینک، جاز کیش، ⁦PayPal⁩، ⁦Payoneer⁩)۔ عملے سے رقم کی تصدیق کے بعد ہی ادائیگی کریں، پھر ثبوت بھیجیں۔",
  breadcrumb: "ادائیگی کے طریقے",
  home: "ہوم",
  eyebrow: "داخلہ اور فیس",
  h1: "کورس فیس کی ادائیگی کے طریقے",
  introLead: "یہ صفحہ ",
  introStrong: "صرف پاکش انسٹیٹیوٹ کی کورس فیس کی ادائیگی کے لیے",
  introTail: " ہے۔ نیچے سے کوئی طریقہ چنیں، پھر ادائیگی کا ثبوت بھیجیں تاکہ ہم داخلے کی تصدیق کر سکیں۔",
  confirmWhatsapp: "واٹس ایپ پر ادائیگی کی تصدیق کریں",
  apply: "داخلے کے لیے اپلائی کریں",
  tipLabel: "طلبہ کے لیے:",
  tip: "کورس فیس کے لیے نیچے دیا گیا کوئی بھی تصدیق شدہ طریقہ استعمال کریں۔ ادائیگی کے بعد اسکرین شاٹ بھیجیں تاکہ ٹیم تصدیق کر کے آپ کا داخلہ کنفرم کرے۔ ثبوت اپ لوڈ کرنا ادائیگی کی تصدیق نہیں ہے۔",
  policyTitle: "ادائیگی سے پہلے ضرور پڑھیں",
  policyBefore:
    "ادائیگی صرف تب کریں جب پاکش کے عملے کی طرف سے آپ کے پاس تاریخ والی تحریری فیس آفر ہو جس میں آپ کی مخصوص رقم، کورس یا سیشن کی تفصیل اور پالیسی ورژن ",
  policyAfter: " درج ہو۔ نیچے دیے گئے کیو آر کوڈز اور اکاؤنٹ کی تفصیلات صرف معلوماتی ذرائع ہیں، بذاتِ خود انوائس نہیں۔",
  noChangeOfMind:
    "کورس فیس سیکھنے والے کے ارادہ بدلنے، وقت کے مسئلے، کلاس چھوٹنے یا ادائیگی کے بعد منسوخی پر واپس نہیں ہوتی۔ یہ قانون کے تحت آپ کے کسی حق کو ختم نہیں کرتا اگر پاکش انسٹیٹیوٹ طے شدہ تربیت نہ دے، اس کے بارے میں غلط بیانی کرے یا ناقص خدمت دے۔",
  englishBinding: "شرائط اور پالیسیوں کا انگریزی نسخہ ہی قانونی طور پر لاگو ہے۔",
  terms: "تربیت کی شرائط",
  refund: "ادائیگی اور منسوخی کی پالیسی",
  studentGuide: "طلبہ کی رہنمائی (انگریزی)",
  channelsTitle: "ادائیگی کا طریقہ چنیں",
  channelsIntro:
    "پاکش انسٹیٹیوٹ کی کورس فیس کے لیے یہ تصدیق شدہ ذرائع استعمال کریں۔ پاکستان میں بینک ٹرانسفر اور جاز کیش عام طور پر سب سے تیز ہیں۔",
  paymentDetails: "ادائیگی کی تفصیلات",
  scanToPay: "اسکین کر کے ادائیگی کریں",
  downloadQr: "کیو آر ڈاؤن لوڈ کریں",
  copy: "کاپی",
  copied: "کاپی ہو گیا",
  copyAria: "کاپی کریں",
  methods: {
    "meezan-bank": {
      title: "میزان بینک ٹرانسفر",
      badge: "بینک ٹرانسفر",
      description: "براہِ راست بینک ٹرانسفر — بڑی کورس فیس کی ادائیگی کے لیے موزوں۔",
      note: "میزان موبائل بینکنگ سے ⁦PAKISH GROUP-1445⁩ کو اسکین کر کے ادائیگی کریں۔",
      qrCaption: "میزان بینک سے ادائیگی کے لیے اسکین کریں۔",
      qrAlt: "پاکش گروپ کی کورس فیس کے لیے میزان بینک کا کیو آر کوڈ",
      downloadAria: "میزان بینک کا کیو آر کوڈ ڈاؤن لوڈ کریں",
      labels: { "Account Title": "اکاؤنٹ ٹائٹل", "Account No.": "اکاؤنٹ نمبر", IBAN: "آئی بی اے این (IBAN)" },
    },
    "jazzcash-raast": {
      title: "جاز کیش / راست",
      badge: "موبائل والیٹ",
      description: "جاز کیش ایپ سے یا کسی بھی موبائل پر ⁦*786*0#⁩ ڈائل کر کے فوراً ادائیگی کریں۔",
      note: "جاز کیش ایپ میں ⁦Send Money → Pay to TILL⁩ استعمال کریں، یا ⁦*786*0#⁩ ڈائل کریں۔",
      qrCaption: "جاز کیش / راست سے ادائیگی کے لیے اسکین کریں یا ٹِل آئی ڈی ⁦980805031⁩ استعمال کریں۔",
      qrAlt: "پاکش گروپ کی کورس فیس کے لیے جاز کیش اور راست کا کیو آر کوڈ",
      downloadAria: "جاز کیش راست کا کیو آر کوڈ ڈاؤن لوڈ کریں",
      labels: { "Account Title": "اکاؤنٹ ٹائٹل", "TILL ID": "ٹِل آئی ڈی (TILL ID)", "Dial code": "ڈائل کوڈ" },
    },
    paypal: {
      title: "⁦PayPal⁩ ادائیگی",
      badge: "بین الاقوامی",
      description: "⁦PayPal⁩ سے محفوظ ادائیگی — بیرونِ ملک سے امریکی ڈالر میں فیس دینے کے لیے مفید۔",
      note: "⁦PayPal⁩ سے ادائیگی کے بعد طالب علم کے نام اور کورس کے ساتھ رسید بھیجیں تاکہ ہم داخلے کی تصدیق کر سکیں۔",
      qrCaption: "⁦PayPal⁩ سے ادائیگی کے لیے اسکین کریں۔",
      qrAlt: "پاکش کی کورس فیس کے لیے ⁦PayPal⁩ کا کیو آر کوڈ",
      downloadAria: "⁦PayPal⁩ کا کیو آر کوڈ ڈاؤن لوڈ کریں",
      labels: { "Payment Method": "ادائیگی کا طریقہ", "Best For": "کس کے لیے بہتر", "After payment": "ادائیگی کے بعد" },
      values: {
        "International fee payments": "بیرونِ ملک سے فیس کی ادائیگی",
        "Send screenshot to WhatsApp or billing email": "اسکرین شاٹ واٹس ایپ یا بلنگ ای میل پر بھیجیں",
      },
    },
  },
  payoneer: {
    title: "⁦Payoneer⁩ بین الاقوامی ادائیگی",
    description:
      "اپنے موجودہ ⁦Payoneer⁩ اکاؤنٹ سے ادائیگی کریں، یا پاکش انسٹیٹیوٹ سے اپنی کورس فیس کے لیے محفوظ ادائیگی کی درخواست بھیجنے کو کہیں۔",
    international: "بین الاقوامی",
    manual: "دستی تصدیق",
    sendTitle: "اپنے ⁦Payoneer⁩ اکاؤنٹ سے بھیجیں",
    recipientEmail: "وصول کنندہ کی ای میل",
    paymentPath: "ادائیگی کا راستہ (⁦Payoneer⁩ ایپ)",
    reference: "ریفرنس",
    referenceHint: "ادائیگی کی تفصیل میں طالب علم کا نام اور کورس لکھیں",
    confirmation: "تصدیق",
    confirmationHint: "ٹرانزیکشن آئی ڈی اور رسید واٹس ایپ یا ای میل پر بھیجیں",
    verifyNote:
      "تصدیق سے پہلے ⁦Payoneer⁩ پر دکھائی گئی وصول کنندہ کی تفصیلات چیک کریں۔ یہ آپشن صرف تب دستیاب ہے جب آپ کا ⁦Payoneer⁩ اکاؤنٹ دوسرے ⁦Payoneer⁩ اکاؤنٹ کو ادائیگی کی اجازت دیتا ہو۔",
    confirmCta: "واٹس ایپ پر ادائیگی کی تصدیق بھیجیں",
    requestTitle: "محفوظ ⁦Payoneer⁩ درخواست مانگیں",
    requestText:
      "اپنا نام، کورس، رقم، کرنسی اور ادائیگی کرنے والے کی ای میل بھیجیں۔ ہم آپ کی فیس کے لیے مخصوص ⁦Payoneer⁩ ادائیگی کی درخواست بھیجیں گے۔",
    requestCta: "واٹس ایپ پر درخواست کریں",
    email: "ای میل",
    manualNote:
      "⁦Payoneer⁩ ادائیگیوں کی تصدیق دستی طور پر کی جاتی ہے۔ ٹرانزیکشن آئی ڈی اور رسید ضرور دیں۔ داخلہ تصدیق کے بعد کنفرم ہوتا ہے۔",
  },
  stepsTitle: "طلبہ کے لیے ادائیگی کی ہدایات",
  stepsIntro: "عملے سے فیس کی تصدیق کے بعد ہی ادائیگی کریں۔ ثبوت اپ لوڈ کرنا خودکار تصدیق نہیں۔",
  steps: [
    { title: "فیس کی تصدیق کا انتظار کریں", body: "ادائیگی صرف تب کریں جب پاکش کا عملہ آپ کی کورس فیس اور ادائیگی کی ہدایات کی تصدیق کر دے۔" },
    { title: "تصدیق شدہ کورس فیس ادا کریں", body: "تصدیق شدہ رقم کے لیے دیے گئے طریقوں میں سے کوئی ایک استعمال کریں۔" },
    { title: "ادائیگی کا ثبوت بھیجیں", body: "ادائیگی کا اسکرین شاٹ یا رسید واٹس ایپ یا ای میل پر بھیجیں۔ ثبوت بھیجنا خودکار تصدیق نہیں ہے۔" },
    { title: "تصدیق اور اگلے قدم", body: "ہماری ٹیم ادائیگی کی تصدیق کرتی ہے، پھر داخلے اور اکیڈمی تک رسائی کی تیاری پر کنفرم کرتی ہے۔" },
  ],
  confirmationTitle: "ادائیگی کی تصدیق",
  confirmationIntro:
    "کورس فیس ادا کرنے کے بعد ادائیگی کا اسکرین شاٹ ہماری ٹیم کو بھیجیں۔ ہم تصدیق کر کے آپ کا داخلہ کنفرم کریں گے۔",
  whatsappPrimary: "واٹس ایپ (پہلی ترجیح)",
  email: "ای میل",
  preferred: "ترجیحی:",
  alternative: "متبادل:",
  sendScreenshot: "واٹس ایپ پر اسکرین شاٹ بھیجیں",
  backToAdmission: "داخلہ فارم پر واپس",
};

export const PAYMENT_COPY: Record<Locale, PaymentCopy> = { en: EN, rur: RUR, ur: UR };
