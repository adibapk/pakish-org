import type { PlatformPreference, TrainingPreference } from "@/lib/admission/types";
import type { Locale } from "./config";

export interface AdmissionFormCopy {
  cardTitle: string;
  cardDescription: string;
  fullName: string;
  fullNamePlaceholder: string;
  whatsapp: string;
  email: string;
  course: string;
  coursePlaceholder: string;
  format: string;
  formatPlaceholder: string;
  formats: Partial<Record<TrainingPreference, string>>;
  groupSize: string;
  groupSizePlaceholder: string;
  groupSizeHelp: string;
  platform: string;
  platformPlaceholder: string;
  platforms: Record<PlatformPreference, string>;
  counselling: string;
  discovery: string;
  discoveryPlaceholder: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  submitting: string;
}

export const ADMISSION_FORM_COPY: Record<Locale, AdmissionFormCopy> = {
  en: {
    cardTitle: "Admission Request",
    cardDescription: "Your request is saved securely for staff review. You can continue on WhatsApp and payment steps after submitting.",
    fullName: "Full Name",
    fullNamePlaceholder: "Your full name",
    whatsapp: "WhatsApp Number",
    email: "Email Address (optional)",
    course: "Select Course",
    coursePlaceholder: "Choose a course",
    format: "How would you like to learn?",
    formatPlaceholder: "Choose a learning format",
    formats: {
      "live-online": "1-to-1 live online (Google Meet or Zoom)",
      "group-online": "Small group live online (lower fee per person)",
      "office-team": "Team / organisation training (online or at your office)",
      "in-center": "Campus learning in Gulshan-e-Iqbal (on request)",
    },
    groupSize: "Group size, if you already have a group (optional)",
    groupSizePlaceholder: "For example 4",
    groupSizeHelp: "No group yet? Leave this empty and we can try to add you to one. Groups of 3 to 6 usually pay up to 25% less per person.",
    platform: "Preferred class platform (optional)",
    platformPlaceholder: "Select a platform",
    platforms: { "google-meet": "Google Meet (recommended)", zoom: "Zoom", other: "Other — I'll explain in the message", "not-sure": "Not sure yet" },
    counselling: "I'd like a free counselling call to help me choose the right course and format.",
    discovery: "How did you first hear about Pakish Institute? (optional)",
    discoveryPlaceholder: "Select a source",
    message: "Message / Requirements (optional)",
    messagePlaceholder: "Your goals, preferred days and times, team size, or anything you want advice on",
    submit: "Submit Admission Request",
    submitting: "Submitting…",
  },
  rur: {
    cardTitle: "Admission ki darkhwast",
    cardDescription: "Aap ki darkhwast staff ke jaize ke liye mehfooz kar li jati hai. Bhejne ke baad aap WhatsApp par baat jari rakh sakte hain.",
    fullName: "Poora naam",
    fullNamePlaceholder: "Aap ka poora naam",
    whatsapp: "WhatsApp number",
    email: "Email (ikhtiyari)",
    course: "Course chunein",
    coursePlaceholder: "Course chunein",
    format: "Aap kaise seekhna chahte hain?",
    formatPlaceholder: "Seekhne ka tareeqa chunein",
    formats: {
      "live-online": "1-to-1 live online (Google Meet ya Zoom)",
      "group-online": "Chhota group live online (per person kam fees)",
      "office-team": "Team / idaare ki training (online ya aap ke daftar mein)",
      "in-center": "Gulshan-e-Iqbal campus par (darkhwast par)",
    },
    groupSize: "Group ke kitne log hain, agar group bana hua hai (ikhtiyari)",
    groupSizePlaceholder: "Misal ke tor par 4",
    groupSizeHelp: "Abhi group nahi hai? Khali chhor dein, hum aap ko kisi group mein shamil karne ki koshish karenge. 3 se 6 logon ka group aam tor par per person 25% tak kam fees deta hai.",
    platform: "Class ke liye pasandeeda platform (ikhtiyari)",
    platformPlaceholder: "Platform chunein",
    platforms: { "google-meet": "Google Meet (behtar)", zoom: "Zoom", other: "Koi aur — message mein batata hoon", "not-sure": "Abhi pata nahi" },
    counselling: "Mujhe sahi course aur tareeqa chunne ke liye muft counselling call chahiye.",
    discovery: "Aap ne Pakish Institute ke bare mein pehli dafa kahan suna? (ikhtiyari)",
    discoveryPlaceholder: "Zariya chunein",
    message: "Paigham / zaroorat (ikhtiyari)",
    messagePlaceholder: "Aap ka maqsad, munasib din aur waqt, team ka size, ya jis cheez par mashwara chahiye",
    submit: "Admission ki darkhwast bhejein",
    submitting: "Bheja ja raha hai…",
  },
  ur: {
    cardTitle: "داخلے کی درخواست",
    cardDescription: "آپ کی درخواست عملے کے جائزے کے لیے محفوظ کر لی جاتی ہے۔ بھیجنے کے بعد آپ واٹس ایپ پر بات جاری رکھ سکتے ہیں۔",
    fullName: "پورا نام",
    fullNamePlaceholder: "آپ کا پورا نام",
    whatsapp: "واٹس ایپ نمبر",
    email: "ای میل (اختیاری)",
    course: "کورس منتخب کریں",
    coursePlaceholder: "کورس منتخب کریں",
    format: "آپ کیسے سیکھنا چاہتے ہیں؟",
    formatPlaceholder: "سیکھنے کا طریقہ منتخب کریں",
    formats: {
      "live-online": "ون ٹو ون لائیو آن لائن (گوگل میٹ یا زوم)",
      "group-online": "چھوٹا گروپ لائیو آن لائن (فی کس کم فیس)",
      "office-team": "ٹیم / ادارے کی تربیت (آن لائن یا آپ کے دفتر میں)",
      "in-center": "گلشنِ اقبال کیمپس پر (درخواست پر)",
    },
    groupSize: "گروپ میں کتنے افراد ہیں، اگر گروپ بنا ہوا ہے (اختیاری)",
    groupSizePlaceholder: "مثلاً 4",
    groupSizeHelp: "ابھی گروپ نہیں ہے؟ خالی چھوڑ دیں، ہم آپ کو کسی گروپ میں شامل کرنے کی کوشش کریں گے۔ 3 سے 6 افراد کا گروپ عام طور پر فی کس 25 فیصد تک کم فیس ادا کرتا ہے۔",
    platform: "کلاس کے لیے پسندیدہ پلیٹ فارم (اختیاری)",
    platformPlaceholder: "پلیٹ فارم منتخب کریں",
    platforms: { "google-meet": "گوگل میٹ (بہتر)", zoom: "زوم", other: "کوئی اور — پیغام میں بتاتا ہوں", "not-sure": "ابھی معلوم نہیں" },
    counselling: "مجھے درست کورس اور طریقہ منتخب کرنے کے لیے مفت مشاورتی کال چاہیے۔",
    discovery: "آپ نے پاکش انسٹیٹیوٹ کے بارے میں پہلی بار کہاں سنا؟ (اختیاری)",
    discoveryPlaceholder: "ذریعہ منتخب کریں",
    message: "پیغام / ضرورت (اختیاری)",
    messagePlaceholder: "آپ کا مقصد، مناسب دن اور وقت، ٹیم کا سائز، یا جس بات پر مشورہ چاہیے",
    submit: "داخلے کی درخواست بھیجیں",
    submitting: "بھیجی جا رہی ہے…",
  },
};
