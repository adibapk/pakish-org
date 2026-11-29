/**
 * Copy for the admission "what happens next" screen and the optional payment
 * proof form. English values mirror lib/admission/constants.ts.
 */

import { ADMISSION_NEXT_STEPS, ADMISSION_PAGE_COPY } from "@/lib/admission/constants";
import type { Locale } from "./config";

export interface AdmissionNextStepsCopy {
  received: string;
  h1: string;
  thanksLead: (name: string) => string;
  statusNote: (status: string) => string;
  leadReference: string;
  noInviteNote: string;
  reviewTitle: string;
  reviewDescription: string;
  steps: { step: string; title: string; detail: string }[];
  whatsappCta: string;
  studentGuide: string;
  paymentTitle: string;
  paymentConfirmNote: string;
  policyRequestNote: string;
  terms: string;
  refund: string;
  viewPaymentMethods: string;
  emailLabel: string;
  proofInstructions: (requestId: string) => string;
  proofCardTitle: string;
  proofCardDescription: string;
  browseCourses: string;
  academyAccessNote: string;
  proof: PaymentProofCopy;
}

export interface PaymentProofCopy {
  receivedTitle: string;
  receivedText: string;
  title: string;
  description: string;
  reference: string;
  referencePlaceholder: string;
  screenshot: string;
  selected: string;
  notes: string;
  notesPlaceholder: string;
  submit: string;
  submitting: string;
  imageOnly: string;
  tooLarge: string;
  failed: string;
  generic: string;
}

export const ADMISSION_NEXT_STEPS_COPY: Record<Locale, AdmissionNextStepsCopy> = {
  en: {
    received: "Application received",
    h1: "What happens next",
    thanksLead: (name) => `Thank you, ${name}. Your admission request for `,
    statusNote: (status) =>
      ` is saved (status: ${status}). This is not yet an accepted seat, fee invoice, verified payment, or Academy enrollment.`,
    leadReference: "Lead reference:",
    noInviteNote: ADMISSION_PAGE_COPY.noInviteNote,
    reviewTitle: "Review before payment",
    reviewDescription: "Our team contacts you first. Pay only after the fee and instructions are confirmed.",
    steps: ADMISSION_NEXT_STEPS.map((item) => ({ step: item.step, title: item.title, detail: item.detail })),
    whatsappCta: "Message us on WhatsApp",
    studentGuide: "Read the Student Guide",
    paymentTitle: "Payment methods (informational)",
    paymentConfirmNote: ADMISSION_PAGE_COPY.paymentConfirmNote,
    policyRequestNote: ADMISSION_PAGE_COPY.policyRequestNote,
    terms: "Terms",
    refund: "Payment & Cancellation",
    viewPaymentMethods: "View payment methods",
    emailLabel: "Email",
    proofInstructions: (id) =>
      `After staff confirms your fee, include your name, course, amount, transaction reference, and request ID (${id}) with any screenshot.`,
    proofCardTitle: "Optional: payment proof after fee confirmation",
    proofCardDescription:
      "Use this only when our team has confirmed your amount and asked you to pay. Uploading proof does not verify payment or enroll you.",
    browseCourses: "Browse more courses",
    academyAccessNote: ADMISSION_PAGE_COPY.academyAccessNote,
    proof: {
      receivedTitle: "Payment proof received",
      receivedText: "Status set to Submitted. Our team will verify and update your enrollment.",
      title: "Submit Payment Proof",
      description:
        "Optional for now — you can also send the screenshot on WhatsApp. Reference number helps faster verification.",
      reference: "Payment reference number",
      referencePlaceholder: "Transaction ID / JazzCash ref / bank reference",
      screenshot: "Screenshot (optional)",
      selected: "Selected:",
      notes: "Notes (optional)",
      notesPlaceholder: "Amount paid, method used, etc.",
      submit: "Submit for verification",
      submitting: "Submitting…",
      imageOnly: "Please upload an image screenshot (PNG, JPG, or WebP).",
      tooLarge: "Screenshot is too large (max 1.5 MB). Prefer WhatsApp for large files.",
      failed: "Unable to submit payment proof.",
      generic: "Something went wrong.",
    },
  },
  rur: {
    received: "Darkhwast mil gayi",
    h1: "Ab aage kya hoga",
    thanksLead: (name) => `Shukriya, ${name}. Aap ki admission request (`,
    statusNote: (status) =>
      `) save ho gayi hai (status: ${status}). Yeh abhi confirm seat, fee invoice, tasdeeq shuda payment ya Academy enrollment nahi hai.`,
    leadReference: "Lead reference:",
    noInviteNote:
      "Invitation ke baghair apply karein. Academy access admission ki manzoori aur enrollment ke baad milta hai.",
    reviewTitle: "Payment se pehle jaiza",
    reviewDescription:
      "Hamari team pehle aap se rabta karti hai. Fees aur hidayat confirm hone ke baad hi payment karein.",
    steps: [
      {
        step: "1",
        title: "Muft counselling: hum rabta kar ke sahi course aur tareeqa confirm karte hain.",
        detail:
          "WhatsApp, phone ya email par hum aap ke maqasid, course, tareeqa (1-to-1, chhota group, team ya campus), platform aur schedule par baat karte hain, kisi bhi payment ki darkhwast se pehle.",
      },
      {
        step: "2",
        title: "Fees aur payment ki hidayat staff confirm karta hai.",
        detail:
          "Kisi bhi payment ki darkhwast se pehle aap ko tareekh wali likhi hui offer milti hai jis mein raqam, course ki tafseel aur policy version 2026-11-29 hota hai. Tab tak public payment pages sirf maloomati hain.",
      },
      {
        step: "3",
        title: "Offer qabool karein, confirm shuda channel se pay karein, phir saboot bhejein.",
        detail:
          "Payment se pehle Terms aur Payment & Cancellation parhein. Screenshot jaize mein madad deta hai; saboot upload karna tasdeeq ya enrollment nahi hai.",
      },
      {
        step: "4",
        title: "Tasdeeq ke baad enrollment aur Academy access milta hai.",
        detail: "Academy accounts sirf invitation se bante hain. Login access manzoori aur enrollment ke baad diya jata hai.",
      },
    ],
    whatsappCta: "WhatsApp par message karein",
    studentGuide: "Student Guide parhein (English)",
    paymentTitle: "Payment ke tareeqe (maloomati)",
    paymentConfirmNote:
      "Hamari team se fees aur payment ki hidayat confirm hone ke baad hi payment karein. Phir jaize ke liye screenshot bhejein — saboot khud-ba-khud tasdeeq nahi.",
    policyRequestNote:
      "Payment se pehle Terms of Training aur Payment & Cancellation Policy (version 2026-11-29) parhein. Payment ke baad irada badalne par course fees wapas nahi hoti; agar Pakish tay shuda training na de to qanooni huqooq barqarar rehte hain.",
    terms: "Terms",
    refund: "Payment aur Cancellation",
    viewPaymentMethods: "Payment ke tareeqe dekhein",
    emailLabel: "Email",
    proofInstructions: (id) =>
      `Staff se fees confirm hone ke baad screenshot ke saath apna naam, course, raqam, transaction reference aur request ID (${id}) zaroor likhein.`,
    proofCardTitle: "Ikhtiyari: fees confirm hone ke baad payment ka saboot",
    proofCardDescription:
      "Yeh sirf tab istemal karein jab hamari team ne raqam confirm kar ke payment ka kaha ho. Saboot upload karne se payment ki tasdeeq ya enrollment nahi hota.",
    browseCourses: "Mazeed courses dekhein",
    academyAccessNote:
      "Pakish Academy (academy.pakish.org) mein registration sirf invitation se hoti hai. Manzoor shuda aur enrolled learners ko academic team login access deti hai.",
    proof: {
      receivedTitle: "Payment ka saboot mil gaya",
      receivedText: "Status Submitted kar diya gaya hai. Hamari team tasdeeq kar ke aap ka enrollment update karegi.",
      title: "Payment ka saboot jama karein",
      description:
        "Abhi ikhtiyari hai — aap screenshot WhatsApp par bhi bhej sakte hain. Reference number se tasdeeq jaldi hoti hai.",
      reference: "Payment reference number",
      referencePlaceholder: "Transaction ID / JazzCash ref / bank reference",
      screenshot: "Screenshot (ikhtiyari)",
      selected: "Chuni gayi file:",
      notes: "Notes (ikhtiyari)",
      notesPlaceholder: "Kitni raqam di, kaun sa tareeqa, waghaira",
      submit: "Tasdeeq ke liye bhejein",
      submitting: "Bheja ja raha hai…",
      imageOnly: "Baraye meharbani image screenshot upload karein (PNG, JPG ya WebP).",
      tooLarge: "Screenshot bohat bada hai (zyada se zyada 1.5 MB). Badi files WhatsApp par bhejein.",
      failed: "Payment ka saboot jama nahi ho saka.",
      generic: "Kuch ghalat ho gaya. Dobara koshish karein ya WhatsApp par bhejein.",
    },
  },
  ur: {
    received: "درخواست موصول ہو گئی",
    h1: "اب آگے کیا ہوگا",
    thanksLead: (name) => `شکریہ، ${name}۔ آپ کی داخلے کی درخواست (`,
    statusNote: (status) =>
      `) محفوظ ہو گئی ہے (اسٹیٹس: ⁦${status}⁩)۔ یہ ابھی تصدیق شدہ نشست، فیس انوائس، تصدیق شدہ ادائیگی یا اکیڈمی میں اندراج نہیں ہے۔`,
    leadReference: "حوالہ نمبر:",
    noInviteNote: "دعوت نامے کے بغیر اپلائی کریں۔ اکیڈمی تک رسائی داخلے کی منظوری اور اندراج کے بعد ملتی ہے۔",
    reviewTitle: "ادائیگی سے پہلے جائزہ",
    reviewDescription: "ہماری ٹیم پہلے آپ سے رابطہ کرتی ہے۔ فیس اور ہدایات کی تصدیق کے بعد ہی ادائیگی کریں۔",
    steps: [
      {
        step: "1",
        title: "مفت مشاورت: ہم رابطہ کر کے درست کورس اور طریقہ طے کرتے ہیں۔",
        detail:
          "واٹس ایپ، فون یا ای میل پر ہم آپ کے مقاصد، کورس، طریقہ (ون ٹو ون، چھوٹا گروپ، ٹیم یا کیمپس)، پلیٹ فارم اور شیڈول پر بات کرتے ہیں، کسی بھی ادائیگی کی درخواست سے پہلے۔",
      },
      {
        step: "2",
        title: "فیس اور ادائیگی کی ہدایات کی تصدیق عملہ کرتا ہے۔",
        detail:
          "کسی بھی ادائیگی کی درخواست سے پہلے آپ کو تاریخ والی تحریری پیشکش ملتی ہے جس میں رقم، کورس کی تفصیل اور پالیسی ورژن ⁦2026-11-29⁩ درج ہوتا ہے۔ تب تک عوامی ادائیگی کے صفحات صرف معلوماتی ہیں۔",
      },
      {
        step: "3",
        title: "پیشکش قبول کریں، تصدیق شدہ ذریعے سے ادائیگی کریں، پھر ثبوت بھیجیں۔",
        detail:
          "ادائیگی سے پہلے شرائط اور ادائیگی و منسوخی کی پالیسی پڑھیں۔ اسکرین شاٹ جائزے میں مدد دیتا ہے؛ ثبوت اپ لوڈ کرنا تصدیق یا اندراج نہیں ہے۔",
      },
      {
        step: "4",
        title: "تصدیق کے بعد اندراج اور اکیڈمی تک رسائی ملتی ہے۔",
        detail: "اکیڈمی اکاؤنٹس صرف دعوت سے بنتے ہیں۔ لاگ اِن کی رسائی منظوری اور اندراج کے بعد دی جاتی ہے۔",
      },
    ],
    whatsappCta: "واٹس ایپ پر پیغام بھیجیں",
    studentGuide: "طلبہ کی رہنمائی پڑھیں (انگریزی)",
    paymentTitle: "ادائیگی کے طریقے (معلوماتی)",
    paymentConfirmNote:
      "ہماری ٹیم سے فیس اور ادائیگی کی ہدایات کی تصدیق کے بعد ہی ادائیگی کریں۔ پھر جائزے کے لیے اسکرین شاٹ بھیجیں — ثبوت خودکار تصدیق نہیں۔",
    policyRequestNote:
      "ادائیگی سے پہلے تربیت کی شرائط اور ادائیگی و منسوخی کی پالیسی (ورژن ⁦2026-11-29⁩) پڑھیں۔ ادائیگی کے بعد ارادہ بدلنے پر کورس فیس واپس نہیں ہوتی؛ اگر پاکش طے شدہ تربیت نہ دے تو قانونی حقوق برقرار رہتے ہیں۔",
    terms: "شرائط",
    refund: "ادائیگی اور منسوخی",
    viewPaymentMethods: "ادائیگی کے طریقے دیکھیں",
    emailLabel: "ای میل",
    proofInstructions: (id) =>
      `عملے سے فیس کی تصدیق کے بعد اسکرین شاٹ کے ساتھ اپنا نام، کورس، رقم، ٹرانزیکشن ریفرنس اور درخواست آئی ڈی (⁦${id}⁩) ضرور لکھیں۔`,
    proofCardTitle: "اختیاری: فیس کی تصدیق کے بعد ادائیگی کا ثبوت",
    proofCardDescription:
      "یہ صرف تب استعمال کریں جب ہماری ٹیم نے رقم کی تصدیق کر کے ادائیگی کا کہا ہو۔ ثبوت اپ لوڈ کرنے سے ادائیگی کی تصدیق یا اندراج نہیں ہوتا۔",
    browseCourses: "مزید کورسز دیکھیں",
    academyAccessNote:
      "پاکش اکیڈمی (⁦academy.pakish.org⁩) میں رجسٹریشن صرف دعوت سے ہوتی ہے۔ منظور شدہ اور داخل شدہ طلبہ کو تعلیمی ٹیم لاگ اِن کی رسائی دیتی ہے۔",
    proof: {
      receivedTitle: "ادائیگی کا ثبوت موصول ہو گیا",
      receivedText: "اسٹیٹس جمع شدہ (Submitted) کر دیا گیا ہے۔ ہماری ٹیم تصدیق کر کے آپ کا اندراج اپ ڈیٹ کرے گی۔",
      title: "ادائیگی کا ثبوت جمع کریں",
      description: "ابھی اختیاری ہے — آپ اسکرین شاٹ واٹس ایپ پر بھی بھیج سکتے ہیں۔ ریفرنس نمبر سے تصدیق جلد ہوتی ہے۔",
      reference: "ادائیگی کا ریفرنس نمبر",
      referencePlaceholder: "Transaction ID / JazzCash ref / bank reference",
      screenshot: "اسکرین شاٹ (اختیاری)",
      selected: "منتخب فائل:",
      notes: "نوٹس (اختیاری)",
      notesPlaceholder: "ادا کی گئی رقم، طریقہ وغیرہ",
      submit: "تصدیق کے لیے بھیجیں",
      submitting: "بھیجا جا رہا ہے…",
      imageOnly: "براہِ کرم تصویر والا اسکرین شاٹ اپ لوڈ کریں (PNG، JPG یا WebP)۔",
      tooLarge: "اسکرین شاٹ بہت بڑا ہے (زیادہ سے زیادہ 1.5 MB)۔ بڑی فائلیں واٹس ایپ پر بھیجیں۔",
      failed: "ادائیگی کا ثبوت جمع نہیں ہو سکا۔",
      generic: "کچھ غلط ہو گیا۔ دوبارہ کوشش کریں یا واٹس ایپ پر بھیجیں۔",
    },
  },
};
