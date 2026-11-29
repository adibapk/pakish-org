/**
 * Course translations (Roman Urdu + Urdu). Technical tool and module names
 * stay in English on purpose: learners search and see them in English.
 */

import type { CourseSlug } from "@/lib/courses/types";

export interface CourseTranslation {
  title: string;
  summary: string;
  duration: string;
  outcomes: string[];
  whoFor: string[];
  project?: string;
}

type Tr = Record<CourseSlug, CourseTranslation>;

export const COURSES_RUR: Tr = {
  "ai-productivity": {
    title: "AI Productivity aur Automation",
    summary: "Jadeed AI tools ke zariye apni productivity barhana, rozana ke kaam automate karna aur smart tareeqe se kaam karna seekhein.",
    duration: "4 se 6 haftay",
    outcomes: [
      "Rozana ke kaam mein ChatGPT, Claude aur Gemini ka asar daar istemal",
      "Research, drafting aur rewriting ke liye behtar prompts likhna",
      "AI ki madad se documents, emails aur business communication tayyar karna",
      "Baar baar kaam aane wale productivity workflows aur prompt templates banana",
      "Dohraye jane wale kaam kam karne ke liye buniyadi automation",
    ],
    whoFor: [
      "Professionals jo AI tools se tez kaam karna chahte hain",
      "Freelancers jo apne kaam ki raftaar aur maiyar behtar karna chahte hain",
      "Students aur beginners jo practical Generative AI seekhna chahte hain",
      "Team members jo rozana ka admin kaam automate karna chahte hain",
    ],
    project: "AI ke zariye meeting notes ko action tracker mein badalna",
  },
  "ai-business": {
    title: "Business ke liye AI aur Workplace Automation",
    summary: "Companies aur teams ke liye unki zaroorat ke mutabiq AI training, taake workflow, productivity aur business processes behtar hon.",
    duration: "Zaroorat ke mutabiq (2 se 8 haftay)",
    outcomes: [
      "Idaare mein AI apnane ke sab se faida mand mauqe pehchanna",
      "Practical AI assistant workflows se staff ki productivity barhana",
      "Documents, reports aur rozana ke admin kaam automate karna",
      "Customer support aur andaruni communication ke mehfooz workflows banana",
      "Har department ke liye AI use cases aur rollout playbook tayyar karna",
    ],
    whoFor: [
      "Business owners aur department managers",
      "Operations, admin aur HR teams",
      "Marketing, sales aur customer support teams",
      "Companies jo apne staff ko baqaida AI training dena chahti hain",
    ],
  },
  "full-stack-ai-development": {
    title: "AI ke saath Jadeed Full Stack Web Development",
    summary: "Naye tareen technologies aur AI-powered development tools ke saath modern web development seekhein.",
    duration: "12 se 16 haftay",
    outcomes: [
      "HTML, CSS aur JavaScript se responsive websites banana",
      "TypeScript ke saath saaf suthra application code likhna",
      "React se interactive interfaces banana",
      "Next.js se applications bana kar deploy karna",
      "APIs jorna aur database ki buniyadi samajh",
    ],
    whoFor: [
      "Beginners jo web development ka career chahte hain",
      "Career badal kar tech mein aane wale",
      "Freelancers jo modern web services dena chahte hain",
      "Students jo AI ki madad se coding seekhna chahte hain",
    ],
    project: "React aur Next.js se service booking app banana",
  },
  "wordpress-woocommerce": {
    title: "Professional WordPress aur WooCommerce Development",
    summary: "Professional business websites aur online stores banana seekhein.",
    duration: "6 se 8 haftay",
    outcomes: [
      "WordPress websites aitmaad se setup aur manage karna",
      "Business zaroorat ke mutabiq themes aur zaroori plugins customise karna",
      "Website ki security aur speed behtar karna",
      "Products aur checkout ke saath WooCommerce stores banana",
      "Payments aur store ki buniyadi settings configure karna",
    ],
    whoFor: [
      "Beginners jo web freelancing shuru karna chahte hain",
      "Business owners jo apni website khud chalate hain",
      "Marketers jinhein WordPress aur store skills chahiye",
      "Agencies ke juniors jo client websites deliver karte hain",
    ],
    project: "Karachi ki ek chhoti dukaan ke liye WooCommerce store banana",
  },
  "cloud-devops": {
    title: "Cloud, Servers aur DevOps ki Buniyad",
    summary: "Linux, cloud infrastructure, VPS management, deployment aur server administration seekhein.",
    duration: "8 se 10 haftay",
    outcomes: [
      "Rozana ke server kaam ke liye Linux ki buniyadi maharat",
      "VPS aur buniyadi cloud resources manage karna",
      "Applications ko servers par baqaida tareeqe se deploy karna",
      "Domains, DNS aur SSL sahi tareeqe se configure karna",
      "Backups aur buniyadi security ke tareeqe laagu karna",
    ],
    whoFor: [
      "Developers jo deployment aur server skills chahte hain",
      "IT support wale jo cloud ki taraf jana chahte hain",
      "Freelancers jo clients ki applications host karte hain",
      "Teams jinhein practical DevOps ki buniyad chahiye",
    ],
    project: "Ek chhoti web app ko Linux VPS par deploy karna",
  },
  "ai-freelancing": {
    title: "AI ke saath Freelancing Career",
    summary: "AI tools se professional services dena aur digital career banana seekhein.",
    duration: "4 se 6 haftay",
    outcomes: [
      "Freelancing ki buniyad aur clients ke saath mehfooz tareeqa-e-kaar",
      "Munasib mauqe dhoondhna aur apni service wazeh tor par pesh karna",
      "AI ki madad se kaam tezi se deliver karna",
      "Behtar proposals aur client communication likhna",
      "Ibtidai portfolio banana jo clients tak pahunchne mein madad de",
    ],
    whoFor: [
      "Beginners jo digital freelancing shuru karna chahte hain",
      "Professionals jo side income ki skills chahte hain",
      "Students jo remote kaam ke liye tayyar hona chahte hain",
      "Service providers jo AI se tez delivery chahte hain",
    ],
    project: "Freelance proposal aur portfolio ka namoona tayyar karna",
  },
  "business-english-professional-communication": {
    title: "Business English aur Professional Communication",
    summary: "Practical program ke zariye daftar mein saaf bolne, professional likhne aur behtar baat cheet ka aitmaad paida karein, aap ki level aur maqsad ke mutabiq.",
    duration: "Mashware ke mutabiq (1 din se 3 mahine)",
    outcomes: [
      "Daftar aur professional mauqon par saaf aur pur-aitmaad baat cheet",
      "Tayyari ke saath aur fori bolne ke liye khayalat ko tarteeb dena",
      "Behtar professional emails, khutoot, applications aur mukhtasar documents likhna",
      "Interviews ki tayyari aur apna tajurba asar daar andaaz mein batana",
      "Presentation, sunne ki salahiyat, body language aur eye contact behtar karna",
    ],
    whoFor: [
      "University students aur graduates jo professional zindagi ki tayyari kar rahe hain",
      "Naukri ke umeedwar jo interview ki tayyari kar rahe hain",
      "Mulazimeen jo emails likhte aur meetings mein hissa lete hain",
      "Karobari afraad aur apna kaam karne wale professionals",
    ],
    project: "Daftar ki ek email behtar karna aur follow-up ki mashq",
  },
};

export const COURSES_UR: Tr = {
  "ai-productivity": {
    title: "اے آئی پروڈکٹیویٹی اور آٹومیشن",
    summary: "جدید اے آئی ٹولز کے ذریعے اپنی کارکردگی بڑھانا، روزمرہ کام خودکار بنانا اور سمجھداری سے کام کرنا سیکھیں۔",
    duration: "4 سے 6 ہفتے",
    outcomes: [
      "روزمرہ کام میں ChatGPT، Claude اور Gemini کا مؤثر استعمال",
      "تحقیق، مسودہ نویسی اور دوبارہ لکھنے کے لیے بہتر پرامپٹس لکھنا",
      "اے آئی کی مدد سے دستاویزات، ای میلز اور کاروباری خط و کتابت تیار کرنا",
      "بار بار کام آنے والے ورک فلو اور پرامپٹ ٹیمپلیٹس بنانا",
      "دہرائے جانے والے کام کم کرنے کے لیے بنیادی آٹومیشن",
    ],
    whoFor: [
      "پیشہ ور افراد جو اے آئی ٹولز سے تیزی سے کام کرنا چاہتے ہیں",
      "فری لانسرز جو اپنے کام کی رفتار اور معیار بہتر بنانا چاہتے ہیں",
      "طلبہ اور نئے سیکھنے والے جو عملی جنریٹو اے آئی سیکھنا چاہتے ہیں",
      "ٹیم کے ارکان جو روزمرہ انتظامی کام خودکار بنانا چاہتے ہیں",
    ],
    project: "اے آئی کے ذریعے میٹنگ نوٹس کو ایکشن ٹریکر میں بدلنا",
  },
  "ai-business": {
    title: "کاروبار کے لیے اے آئی اور دفتری آٹومیشن",
    summary: "کمپنیوں اور ٹیموں کے لیے ان کی ضرورت کے مطابق اے آئی تربیت، تاکہ ورک فلو، کارکردگی اور کاروباری عمل بہتر ہوں۔",
    duration: "ضرورت کے مطابق (2 سے 8 ہفتے)",
    outcomes: [
      "ادارے میں اے آئی اپنانے کے سب سے فائدہ مند مواقع پہچاننا",
      "عملی اے آئی اسسٹنٹ ورک فلو سے عملے کی کارکردگی بڑھانا",
      "دستاویزات، رپورٹس اور روزمرہ انتظامی کام خودکار بنانا",
      "کسٹمر سپورٹ اور اندرونی رابطوں کے محفوظ ورک فلو بنانا",
      "ہر شعبے کے لیے اے آئی کے استعمال اور نفاذ کا لائحہ عمل تیار کرنا",
    ],
    whoFor: [
      "کاروبار کے مالکان اور شعبہ جاتی منیجرز",
      "آپریشنز، ایڈمن اور ایچ آر ٹیمیں",
      "مارکیٹنگ، سیلز اور کسٹمر سپورٹ ٹیمیں",
      "کمپنیاں جو اپنے عملے کو باقاعدہ اے آئی تربیت دینا چاہتی ہیں",
    ],
  },
  "full-stack-ai-development": {
    title: "اے آئی کے ساتھ جدید فل اسٹیک ویب ڈیولپمنٹ",
    summary: "نئی ترین ٹیکنالوجیز اور اے آئی سے چلنے والے ڈیولپمنٹ ٹولز کے ساتھ جدید ویب ڈیولپمنٹ سیکھیں۔",
    duration: "12 سے 16 ہفتے",
    outcomes: [
      "HTML، CSS اور JavaScript سے ریسپانسیو ویب سائٹس بنانا",
      "TypeScript کے ساتھ صاف ستھرا ایپلیکیشن کوڈ لکھنا",
      "React سے انٹرایکٹو انٹرفیس بنانا",
      "Next.js سے ایپلیکیشنز بنا کر ڈیپلائے کرنا",
      "APIs جوڑنا اور ڈیٹا بیس کی بنیادی سمجھ",
    ],
    whoFor: [
      "نئے سیکھنے والے جو ویب ڈیولپمنٹ میں کیریئر چاہتے ہیں",
      "کیریئر بدل کر ٹیک میں آنے والے",
      "فری لانسرز جو جدید ویب سروسز دینا چاہتے ہیں",
      "طلبہ جو اے آئی کی مدد سے کوڈنگ سیکھنا چاہتے ہیں",
    ],
    project: "React اور Next.js سے سروس بکنگ ایپ بنانا",
  },
  "wordpress-woocommerce": {
    title: "پروفیشنل ورڈپریس اور ووکامرس ڈیولپمنٹ",
    summary: "پیشہ ورانہ کاروباری ویب سائٹس اور آن لائن اسٹورز بنانا سیکھیں۔",
    duration: "6 سے 8 ہفتے",
    outcomes: [
      "ورڈپریس ویب سائٹس اعتماد سے سیٹ اپ اور منظم کرنا",
      "کاروباری ضرورت کے مطابق تھیمز اور ضروری پلگ اِنز میں تبدیلی",
      "ویب سائٹ کی سیکیورٹی اور رفتار بہتر بنانا",
      "پروڈکٹس اور چیک آؤٹ کے ساتھ ووکامرس اسٹورز بنانا",
      "ادائیگیوں اور اسٹور کی بنیادی ترتیبات کنفیگر کرنا",
    ],
    whoFor: [
      "نئے سیکھنے والے جو ویب فری لانسنگ شروع کرنا چاہتے ہیں",
      "کاروبار کے مالکان جو اپنی ویب سائٹ خود چلاتے ہیں",
      "مارکیٹرز جنہیں ورڈپریس اور اسٹور کی مہارت چاہیے",
      "ایجنسیوں کے جونیئرز جو کلائنٹس کی ویب سائٹس تیار کرتے ہیں",
    ],
    project: "کراچی کی ایک چھوٹی دکان کے لیے ووکامرس اسٹور بنانا",
  },
  "cloud-devops": {
    title: "کلاؤڈ، سرورز اور ڈیو آپس کی بنیادیں",
    summary: "لینکس، کلاؤڈ انفراسٹرکچر، وی پی ایس مینجمنٹ، ڈیپلائمنٹ اور سرور ایڈمنسٹریشن سیکھیں۔",
    duration: "8 سے 10 ہفتے",
    outcomes: [
      "روزمرہ سرور کے کام کے لیے لینکس کی بنیادی مہارت",
      "وی پی ایس اور بنیادی کلاؤڈ وسائل کا انتظام",
      "ایپلیکیشنز کو سرورز پر منظم طریقے سے ڈیپلائے کرنا",
      "ڈومینز، DNS اور SSL درست طریقے سے کنفیگر کرنا",
      "بیک اپ اور بنیادی سیکیورٹی کے طریقے نافذ کرنا",
    ],
    whoFor: [
      "ڈیولپرز جو ڈیپلائمنٹ اور سرور کی مہارت چاہتے ہیں",
      "آئی ٹی سپورٹ کے افراد جو کلاؤڈ کی طرف جانا چاہتے ہیں",
      "فری لانسرز جو کلائنٹس کی ایپلیکیشنز ہوسٹ کرتے ہیں",
      "ٹیمیں جنہیں عملی ڈیو آپس کی بنیاد چاہیے",
    ],
    project: "ایک چھوٹی ویب ایپ کو لینکس وی پی ایس پر ڈیپلائے کرنا",
  },
  "ai-freelancing": {
    title: "اے آئی کے ساتھ فری لانسنگ کیریئر",
    summary: "اے آئی ٹولز سے پیشہ ورانہ خدمات فراہم کرنا اور ڈیجیٹل کیریئر بنانا سیکھیں۔",
    duration: "4 سے 6 ہفتے",
    outcomes: [
      "فری لانسنگ کی بنیادیں اور کلائنٹس کے ساتھ محفوظ طریقۂ کار",
      "مناسب مواقع تلاش کرنا اور اپنی سروس واضح طور پر پیش کرنا",
      "اے آئی کی مدد سے کام تیزی سے مکمل کرنا",
      "بہتر پروپوزلز اور کلائنٹ سے رابطے کی تحریر",
      "ابتدائی پورٹ فولیو بنانا جو کلائنٹس تک پہنچنے میں مدد دے",
    ],
    whoFor: [
      "نئے سیکھنے والے جو ڈیجیٹل فری لانسنگ شروع کرنا چاہتے ہیں",
      "پیشہ ور افراد جو اضافی آمدنی کی مہارتیں چاہتے ہیں",
      "طلبہ جو ریموٹ کام کے لیے تیار ہونا چاہتے ہیں",
      "خدمات فراہم کرنے والے جو اے آئی سے تیز ڈیلیوری چاہتے ہیں",
    ],
    project: "فری لانس پروپوزل اور پورٹ فولیو کا نمونہ تیار کرنا",
  },
  "business-english-professional-communication": {
    title: "بزنس انگلش اور پیشہ ورانہ ابلاغ",
    summary: "عملی پروگرام کے ذریعے دفتر میں صاف بولنے، پیشہ ورانہ لکھنے اور مؤثر بات چیت کا اعتماد پیدا کریں، آپ کی سطح اور مقصد کے مطابق۔",
    duration: "مشاورت کے مطابق (1 دن سے 3 مہینے)",
    outcomes: [
      "دفتری اور پیشہ ورانہ مواقع پر صاف اور پُراعتماد گفتگو",
      "تیاری کے ساتھ اور فی البدیہہ بولنے کے لیے خیالات کو ترتیب دینا",
      "بہتر پیشہ ورانہ ای میلز، خطوط، درخواستیں اور مختصر دستاویزات لکھنا",
      "انٹرویو کی تیاری اور اپنا تجربہ مؤثر انداز میں بیان کرنا",
      "پریزنٹیشن، سننے کی صلاحیت، باڈی لینگویج اور آنکھ سے رابطہ بہتر بنانا",
    ],
    whoFor: [
      "یونیورسٹی کے طلبہ اور گریجویٹس جو پیشہ ورانہ زندگی کی تیاری کر رہے ہیں",
      "ملازمت کے امیدوار جو انٹرویو کی تیاری کر رہے ہیں",
      "ملازمین جو ای میلز لکھتے اور میٹنگز میں شریک ہوتے ہیں",
      "کاروباری افراد اور اپنا کام کرنے والے پیشہ ور",
    ],
    project: "دفتر کی ایک ای میل بہتر بنانا اور فالو اپ کی مشق",
  },
};

export function getCourseTranslation(locale: "rur" | "ur", slug: CourseSlug): CourseTranslation {
  return (locale === "rur" ? COURSES_RUR : COURSES_UR)[slug];
}
