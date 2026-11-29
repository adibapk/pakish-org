/**
 * Translated site copy for Roman Urdu (rur) and Urdu (ur).
 * English values mirror lib/delivery-model.ts and lib/home-content.ts.
 * Glossary: course = course / کورس · fee = fees / فیس · admission = admission
 * (dakhla) / داخلہ · counselling = counselling (mashwara) / مشاورت.
 * Numbers use Western digits in every language for clarity.
 */

import type { Locale } from "./config";

export interface FormatCopy {
  id: "one-to-one" | "small-group" | "organisation" | "campus";
  title: string;
  bestFor: string;
  description: string;
  points: string[];
  cta: string;
  href: string;
}

export interface SiteCopy {
  nav: {
    courses: string;
    allCourses: string;
    training: string;
    oneToOne: string;
    group: string;
    team: string;
    counselling: string;
    workshops: string;
    campus: string;
    fees: string;
    apply: string;
    language: string;
    womensEmpowerment: string;
    insights: string;
    academy: string;
  };
  hero: {
    backedBy: string;
    h1: string;
    intro: string;
    exploreCourses: string;
    counsellingCta: string;
    reassurance: string;
    buildsTitle: string;
    buildsSubtitle: string;
  };
  ways: {
    title: string;
    intro: string;
    formats: FormatCopy[];
    workshopsLink: string;
    workspaceTitle: string;
    workspaceText: string;
    gmailNote: string;
    counsellingTitle: string;
    counsellingText: string;
    feeShort: string;
    installments: string;
  };
  courses: {
    title: string;
    intro: string;
    duration: string;
    indicativeFee: string;
    customQuote: string;
    viewCourse: string;
    whatYouLearn: string;
    whoFor: string;
    curriculum: string;
    curriculumNote: string;
    tools: string;
    apply: string;
    askWhatsApp: string;
    sampleProject: string;
    formatsTitle: string;
    feesTitle: string;
    englishVersion: string;
  };
  steps: { title: string; items: { title: string; description: string }[] };
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  fees: {
    title: string;
    metaTitle: string;
    intro: string;
    course: string;
    groupNote: string;
  };
  campus: {
    title: string;
    metaTitle: string;
    intro: string;
    paragraphs: string[];
    address: string;
    cta: string;
  };
  admission: {
    title: string;
    metaTitle: string;
    intro: string;
    whatsappTitle: string;
    whatsappText: string;
    formTitle: string;
    formNote: string;
    policyNote: string;
  };
  footer: {
    tagline: string;
    legalNote: string;
    contact: string;
  };
  meta: {
    homeTitle: string;
    homeDescription: string;
    coursesTitle: string;
    coursesDescription: string;
  };
}

const EN_FORMATS: FormatCopy[] = [
  {
    id: "one-to-one",
    title: "1-to-1 Live Online",
    bestFor: "Fastest progress on your own schedule",
    description:
      "A dedicated instructor teaches only you, live on Google Meet (or Zoom if agreed), at times that suit you.",
    points: ["Pace and examples built around your goals", "Learn from anywhere in Pakistan or abroad", "Practical tasks reviewed by your instructor"],
    cta: "Apply for 1-to-1",
    href: "/admission?training=live-online",
  },
  {
    id: "small-group",
    title: "Small Group Live Online",
    bestFor: "Lower fee per person, learning with peers",
    description:
      "Learn together with friends, classmates or colleagues from any city. A group of 3–6 learners usually pays up to 25% less per person.",
    points: ["Bring your own group, or ask us to add you to one", "Same practical, project-based syllabus", "Final per-person fee depends on the confirmed group size"],
    cta: "Apply as a group",
    href: "/admission?training=group-online",
  },
  {
    id: "organisation",
    title: "Team & Organisation Training",
    bestFor: "Offices and institutions upskilling their staff",
    description:
      "AI and digital-skills training built around your team's real work, delivered at your premises or live on Google Meet, for example one to three sessions a week.",
    points: ["Short needs assessment before we propose a plan", "Your workflows, tools and documents as examples", "On-site in Karachi, or online for teams anywhere"],
    cta: "Request team training",
    href: "/admission?training=office-team",
  },
  {
    id: "campus",
    title: "Campus Learning (on request)",
    bestFor: "Learners who prefer face-to-face classes",
    description:
      "Prefer to learn in person? Ask about sessions at our Gulshan-e-Iqbal campus on Main University Road, Karachi. We arrange this case by case.",
    points: ["Arranged when an instructor and timing are available", "Same syllabus and fee approach as online learning"],
    cta: "Ask about campus learning",
    href: "/campus/gulshan-e-iqbal",
  },
];

const RUR_FORMATS: FormatCopy[] = [
  {
    id: "one-to-one",
    title: "1-to-1 Live Online",
    bestFor: "Apne waqt par sab se tez seekhna",
    description:
      "Ek instructor sirf aap ko parhata hai, Google Meet par live (ya agar tay ho to Zoom par), aap ke munasib waqt par.",
    points: ["Raftaar aur misalein aap ke maqsad ke mutabiq", "Pakistan ya bairoon-e-mulk, kahin se bhi seekhein", "Practical kaam aap ka instructor check karta hai"],
    cta: "1-to-1 ke liye apply karein",
    href: "/admission?training=live-online",
  },
  {
    id: "small-group",
    title: "Chhota Group, Live Online",
    bestFor: "Per person kam fees, doston ke saath seekhna",
    description:
      "Kisi bhi shehar se dost, classmates ya colleagues ek saath seekhein. 3 se 6 logon ka group aam tor par per person 25% tak kam fees deta hai.",
    points: ["Apna group layein, ya hum aap ko kisi group mein shamil karne ki koshish karein", "Wahi practical, project wala syllabus", "Aakhri per-person fees group ke tay size par munhasir hai"],
    cta: "Group ki soorat mein apply karein",
    href: "/admission?training=group-online",
  },
  {
    id: "organisation",
    title: "Team aur Idaron ki Training",
    bestFor: "Daftar aur idaare jo apne staff ko tayyar karna chahte hain",
    description:
      "Aap ki team ke asal kaam par mabni AI aur digital skills ki training, aap ke daftar mein ya Google Meet par live, misal ke tor par hafte mein 1 se 3 sessions.",
    points: ["Plan dene se pehle aap ki zaroorat ka mukhtasar jaiza", "Misalein aap ke apne workflows, tools aur documents se", "Karachi mein aap ke daftar mein, ya kahin bhi online"],
    cta: "Team training ki darkhwast karein",
    href: "/admission?training=office-team",
  },
  {
    id: "campus",
    title: "Campus par Seekhna (darkhwast par)",
    bestFor: "Jo aamne saamne class pasand karte hain",
    description:
      "Aamne saamne seekhna chahte hain? Main University Road, Karachi par hamare Gulshan-e-Iqbal campus mein sessions ke bare mein poochhein. Ye har case ke mutabiq arrange hota hai.",
    points: ["Jab instructor aur munasib waqt dastiyab ho", "Wahi syllabus aur fees ka tareeqa jo online mein hai"],
    cta: "Campus ke bare mein poochhein",
    href: "/campus/gulshan-e-iqbal",
  },
];

const UR_FORMATS: FormatCopy[] = [
  {
    id: "one-to-one",
    title: "ون ٹو ون لائیو آن لائن",
    bestFor: "اپنے وقت پر سب سے تیز سیکھنا",
    description:
      "ایک انسٹرکٹر صرف آپ کو سکھاتا ہے، گوگل میٹ پر لائیو (یا طے ہو تو زوم پر)، آپ کے مناسب وقت پر۔",
    points: ["رفتار اور مثالیں آپ کے مقصد کے مطابق", "پاکستان یا بیرونِ ملک، کہیں سے بھی سیکھیں", "عملی کام آپ کا انسٹرکٹر چیک کرتا ہے"],
    cta: "ون ٹو ون کے لیے اپلائی کریں",
    href: "/admission?training=live-online",
  },
  {
    id: "small-group",
    title: "چھوٹا گروپ، لائیو آن لائن",
    bestFor: "فی کس کم فیس، ساتھیوں کے ساتھ سیکھنا",
    description:
      "کسی بھی شہر سے دوست، ہم جماعت یا ساتھی مل کر سیکھیں۔ 3 سے 6 افراد کا گروپ عام طور پر فی کس 25 فیصد تک کم فیس ادا کرتا ہے۔",
    points: ["اپنا گروپ لائیں، یا ہم آپ کو کسی گروپ میں شامل کرنے کی کوشش کریں", "وہی عملی، پروجیکٹ پر مبنی نصاب", "حتمی فی کس فیس گروپ کے طے شدہ سائز پر منحصر ہے"],
    cta: "گروپ کی صورت میں اپلائی کریں",
    href: "/admission?training=group-online",
  },
  {
    id: "organisation",
    title: "ٹیم اور اداروں کی تربیت",
    bestFor: "دفاتر اور ادارے جو اپنے عملے کو تیار کرنا چاہتے ہیں",
    description:
      "آپ کی ٹیم کے اصل کام پر مبنی اے آئی اور ڈیجیٹل مہارتوں کی تربیت، آپ کے دفتر میں یا گوگل میٹ پر لائیو، مثلاً ہفتے میں ایک سے تین سیشن۔",
    points: ["پلان دینے سے پہلے آپ کی ضرورت کا مختصر جائزہ", "مثالیں آپ کے اپنے ورک فلو، ٹولز اور دستاویزات سے", "کراچی میں آپ کے دفتر میں، یا کہیں بھی آن لائن"],
    cta: "ٹیم ٹریننگ کی درخواست کریں",
    href: "/admission?training=office-team",
  },
  {
    id: "campus",
    title: "کیمپس پر سیکھنا (درخواست پر)",
    bestFor: "جو آمنے سامنے کلاس پسند کرتے ہیں",
    description:
      "آمنے سامنے سیکھنا چاہتے ہیں؟ مین یونیورسٹی روڈ، کراچی پر ہمارے گلشنِ اقبال کیمپس میں سیشنز کے بارے میں پوچھیں۔ یہ ہر کیس کے مطابق ترتیب دیا جاتا ہے۔",
    points: ["جب انسٹرکٹر اور مناسب وقت دستیاب ہو", "وہی نصاب اور فیس کا طریقہ جو آن لائن میں ہے"],
    cta: "کیمپس کے بارے میں پوچھیں",
    href: "/campus/gulshan-e-iqbal",
  },
];

export const SITE_COPY: Record<Locale, SiteCopy> = {
  en: {
    nav: {
      courses: "Courses", allCourses: "All courses", training: "Training", oneToOne: "1-to-1 Live Online", group: "Small Group Online",
      team: "Team Training", counselling: "Free Counselling", workshops: "Free Workshops", campus: "Campus (on request)", fees: "Course fees",
      apply: "Apply", language: "Language", womensEmpowerment: "Women's Empowerment", insights: "Insights", academy: "Academy",
    },
    hero: {
      backedBy: "Pakish Institute, backed by Pakish Group since 1999",
      h1: "Practical IT and AI courses, live online across Pakistan and in Karachi",
      intro: "Learn Generative AI, automation, web development, WordPress, cloud and freelancing 1-to-1 or in a small group with a working instructor, or bring us in to train your team. Every course ends in something you have built yourself.",
      exploreCourses: "Explore courses", counsellingCta: "Get free counselling",
      reassurance: "Counselling is free on WhatsApp. Fees are confirmed in writing before you pay.",
      buildsTitle: "What learners build here", buildsSubtitle: "Real project briefs from our course pages.",
    },
    ways: {
      title: "Choose how you learn",
      intro: "We plan every admission case by case. Pick the format that suits your goals, budget and time; we settle the details with you during free counselling.",
      formats: EN_FORMATS,
      workshopsLink: "Free weekend workshops",
      workspaceTitle: "Your own @pakish.org learning account",
      workspaceText: "Paid 1-to-1 and group packages include a Pakish Google Workspace account (for example yourname@pakish.org) for your course period: Google Meet, Gmail, Drive and Docs under one professional login.",
      gmailNote: "Prefer your personal Gmail? That works too. You can join Google Meet classes with it, but without the Workspace account benefits.",
      counsellingTitle: "Free counselling before you apply",
      counsellingText: "Tell us your interests, goals and schedule on WhatsApp, phone or email. We suggest a course, a format and a realistic plan before you pay anything.",
      feeShort: "Fees shown are indicative.", installments: "Installments may be available on request for longer programs.",
    },
    courses: {
      title: "Courses", intro: "Practical, project-based courses. Fees are indicative and confirmed in writing after free counselling.",
      duration: "Duration", indicativeFee: "Indicative fee", customQuote: "Custom quote", viewCourse: "View course",
      whatYouLearn: "What you will learn", whoFor: "Who this course is for", curriculum: "Course modules",
      curriculumNote: "Module and tool names are kept in English, as they appear in the software you will use.",
      tools: "Tools you will use", apply: "Apply for this course", askWhatsApp: "Ask on WhatsApp", sampleProject: "Sample project",
      formatsTitle: "How you can study this course", feesTitle: "Fees", englishVersion: "Full details in English",
    },
    steps: {
      title: "How admission works",
      items: [
        { title: "Free counselling", description: "Share your goals on WhatsApp, phone or email, or send an admission request." },
        { title: "Agree on format and plan", description: "1-to-1, small group, team or campus, plus platform, schedule and duration." },
        { title: "Written fee offer", description: "You receive a dated offer with the final fee before any payment request." },
        { title: "Start learning", description: "After payment is verified, you get your class schedule and Academy access." },
      ],
    },
    faqTitle: "Common questions",
    faqs: [],
    fees: { title: "Course fees and duration", metaTitle: "Course Fees and Duration | Pakish Institute", intro: "", course: "Course", groupNote: "" },
    campus: { title: "", metaTitle: "", intro: "", paragraphs: [], address: "", cta: "" },
    admission: { title: "", metaTitle: "", intro: "", whatsappTitle: "", whatsappText: "", formTitle: "", formNote: "", policyNote: "" },
    footer: {
      tagline: "Practical IT & AI skills across Pakistan: 1-to-1 and small-group live online, team training, and campus learning in Gulshan-e-Iqbal, Karachi on request.",
      legalNote: "Terms and policies are published in English, which is the binding version.", contact: "Contact",
    },
    meta: { homeTitle: "", homeDescription: "", coursesTitle: "", coursesDescription: "" },
  },

  rur: {
    nav: {
      courses: "Courses", allCourses: "Tamam courses", training: "Training", oneToOne: "1-to-1 Live Online", group: "Chhota Group Online",
      team: "Team Training", counselling: "Muft Counselling", workshops: "Muft Workshops", campus: "Campus (darkhwast par)", fees: "Courses ki fees",
      apply: "Apply karein", language: "Zaban", womensEmpowerment: "Women's Empowerment", insights: "Insights", academy: "Academy",
    },
    hero: {
      backedBy: "Pakish Institute, 1999 se Pakish Group ki sarparasti mein",
      h1: "Pakistan bhar mein live online aur Karachi mein practical IT aur AI courses",
      intro: "Generative AI, automation, web development, WordPress, cloud aur freelancing seekhein, 1-to-1 ya chhote group mein, ek tajurba kaar instructor ke saath. Ya apni team ki training ke liye hamein bulayein. Har course ke aakhir mein aap ke paas apna banaya hua kaam hota hai.",
      exploreCourses: "Courses dekhein", counsellingCta: "Muft counselling lein",
      reassurance: "WhatsApp par counselling muft hai. Payment se pehle fees likhit mein tay hoti hai.",
      buildsTitle: "Yahan learners kya banate hain", buildsSubtitle: "Hamare course pages se asal project briefs.",
    },
    ways: {
      title: "Seekhne ka tareeqa chunein",
      intro: "Hum har admission ko alag dekh kar plan karte hain. Apne maqsad, budget aur waqt ke mutabiq tareeqa chunein; baqi tafseel muft counselling mein aap ke saath tay hoti hai.",
      formats: RUR_FORMATS,
      workshopsLink: "Muft weekend workshops",
      workspaceTitle: "Aap ka apna @pakish.org learning account",
      workspaceText: "Paid 1-to-1 aur group packages mein course ki muddat ke liye Pakish ka Google Workspace account milta hai (misal: aapkanaam@pakish.org). Google Meet, Gmail, Drive aur Docs, sab ek professional login mein.",
      gmailNote: "Apna personal Gmail istemal karna chahte hain? Wo bhi theek hai. Us se Google Meet classes join ho jati hain, lekin Workspace account wale fawaid nahi milte.",
      counsellingTitle: "Apply karne se pehle muft counselling",
      counsellingText: "WhatsApp, phone ya email par apna shauq, maqsad aur waqt batayein. Kuch bhi pay karne se pehle hum aap ko course, tareeqa aur ek haqeeqat pasand plan suggest karte hain.",
      feeShort: "Di gayi fees andaazan (indicative) hain.", installments: "Lambay courses ke liye darkhwast par installments mumkin hain.",
    },
    courses: {
      title: "Courses", intro: "Practical, project par mabni courses. Fees andaazan hain aur muft counselling ke baad likhit mein tay hoti hain.",
      duration: "Muddat", indicativeFee: "Andaazan fees", customQuote: "Zaroorat ke mutabiq quote", viewCourse: "Course dekhein",
      whatYouLearn: "Aap kya seekhenge", whoFor: "Ye course kis ke liye hai", curriculum: "Course modules",
      curriculumNote: "Modules aur tools ke naam English mein hain, jaise wo software mein nazar aate hain.",
      tools: "Jo tools aap istemal karenge", apply: "Is course ke liye apply karein", askWhatsApp: "WhatsApp par poochhein", sampleProject: "Sample project",
      formatsTitle: "Ye course kaise parh sakte hain", feesTitle: "Fees", englishVersion: "Poori tafseel English mein",
    },
    steps: {
      title: "Admission kaise hota hai",
      items: [
        { title: "Muft counselling", description: "WhatsApp, phone ya email par apna maqsad batayein, ya admission request bhejein." },
        { title: "Tareeqa aur plan tay karein", description: "1-to-1, chhota group, team ya campus, aur platform, schedule aur muddat." },
        { title: "Likhit fees offer", description: "Kisi bhi payment se pehle aap ko tareekh ke saath aakhri fees ka offer milta hai." },
        { title: "Seekhna shuru karein", description: "Payment verify hone ke baad aap ko class schedule aur Academy access milta hai." },
      ],
    },
    faqTitle: "Aam sawalaat",
    faqs: [
      { question: "Pakish Institute mein kaun admission le sakta hai?", answer: "Students, career badalne wale, professionals, freelancers, teams aur idaare, Pakistan aur bairoon-e-mulk se. Hamara usool seedha hai: hum parhatay nahi, sikhatay hain. Aap wo practical skills seekhte hain jo kaam par istemal hon." },
      { question: "Classes kaise hoti hain?", answer: "Zyada tar live online: 1-to-1 ya chhote group mein Google Meet par (ya tay ho to Zoom par). Idaare apne daftar mein ya online training le sakte hain. Aamne saamne seekhna ho to Karachi ke Gulshan-e-Iqbal campus ke bare mein poochhein, ye darkhwast par arrange hota hai." },
      { question: "Courses ki fees kitni hai?", answer: "Website par di gayi fees andaazan hai. Aakhri fees tareeqe (1-to-1, group ya team), muddat, group ke size aur customisation par munhasir hai, is liye kam ya zyada ho sakti hai. Counselling ke baad payment se pehle likhit offer mein fees tay hoti hai." },
      { question: "Kya group bana kar fees kam ho sakti hai?", answer: "Ji haan. Kisi bhi shehar se dost, classmates ya colleagues group bana kar live online seekh sakte hain. 3 se 6 logon ka group aam tor par per person 25% tak kam fees deta hai. Group nahi hai? Hamein batayein, hum aap ko kisi group mein shamil karne ki koshish karenge." },
      { question: "Kya mujhe @pakish.org account milega?", answer: "Paid 1-to-1 aur group packages mein course ki muddat ke liye Pakish Google Workspace account milta hai, jis mein Google Meet, Gmail, Drive aur Docs shamil hain. Aap apne personal Gmail se bhi join kar sakte hain, lekin Workspace ke fawaid ke baghair." },
      { question: "Kya aap hamare office staff ko training de sakte hain?", answer: "Ji haan. Hum daftaron aur idaron ke liye AI aur digital skills ki training karte hain, aap ki team ke asal kaam ke mutabiq. Hamara instructor Karachi mein aap ke daftar aa sakta hai, ya hum kahin bhi teams ke liye Google Meet par sessions karte hain." },
      { question: "Mujhe samajh nahi aa raha kaunsa course lun. Madad karenge?", answer: "Ji haan, counselling muft hai. WhatsApp par apna shauq, maqsad aur dastiyab waqt batayein, hum aap ke mutabiq course aur tareeqa suggest karenge." },
      { question: "Karachi campus kahan hai?", answer: "Hamara campus Main University Road, Gulshan-e-Iqbal, Karachi mein hai. Campus par seekhna darkhwast par arrange hota hai, aur yahan muft weekend workshops bhi hoti hain. Aane se pehle WhatsApp par rabta karein." },
    ],
    fees: {
      title: "Courses ki fees aur muddat", metaTitle: "Courses ki Fees aur Muddat | Pakish Institute",
      intro: "Neeche di gayi fees andaazan hain, taake aap budget ke mutabiq course chun sakein. Aakhri fees tareeqe (1-to-1, group ya team), muddat, group ke size aur syllabus mein tabdeeli par munhasir hai, is liye kam ya zyada ho sakti hai. Muft counselling ke baad likhit offer mein fees tay hoti hai, payment us ke baad hoti hai.",
      course: "Course", groupNote: "3 se 6 logon ka group aam tor par per person 25% tak kam fees deta hai. Paid 1-to-1 aur group packages mein @pakish.org Google Workspace account bhi milta hai.",
    },
    campus: {
      title: "Gulshan-e-Iqbal, Karachi mein Pakish Institute ka campus", metaTitle: "Gulshan-e-Iqbal Karachi Campus | Pakish Institute",
      intro: "Aamne saamne seekhna pasand hai? Main University Road par hamare campus mein in-person training darkhwast par arrange hoti hai.",
      paragraphs: [
        "Gulshan-e-Iqbal ka campus Pakish Institute ka Karachi ka markaz hai, jis ki pusht par 1999 se Pakish Group hai. Yahan darkhwast par campus classes, muft weekend workshops aur learners aur idaron se mulaqatein hoti hain.",
        "Hum har admission alag dekh kar plan karte hain. Agar aap in-person class chahte hain to muft counselling mein batayein. Jab instructor aur munasib waqt dastiyab ho, campus sessions arrange kiye jate hain. Fees ka tareeqa wahi hai jo online ka hai.",
      ],
      address: "Main University Road, Gulshan-e-Iqbal, Karachi", cta: "Campus ke bare mein poochhein",
    },
    admission: {
      title: "Admission ke liye apply karein", metaTitle: "Admission | Pakish Institute",
      intro: "Apply karna muft hai aur ye koi khareedari nahi. Batayein aap kya aur kaise seekhna chahte hain: 1-to-1, chhota group, team training ya campus. Hum muft counselling ke liye call ya message karenge, plan tay karenge, aur payment se pehle likhit mein fees bhejenge.",
      whatsappTitle: "Sab se aasaan: WhatsApp", whatsappText: "Apna naam, shehar, pasandeeda course aur seekhne ka tareeqa WhatsApp par bhej dein. Hum jald jawab dete hain.",
      formTitle: "Ya online form bharein", formNote: "Form bharna aasaan hai: naam, WhatsApp number, course aur seekhne ka tareeqa. Bas 1 minute lagta hai.",
      policyNote: "Payment se pehle Terms aur Payment & Cancellation Policy zaroor parhein (English version qanooni tor par laagu hai).",
    },
    footer: {
      tagline: "Pakistan bhar mein practical IT aur AI skills: 1-to-1 aur chhote group mein live online, team training, aur darkhwast par Gulshan-e-Iqbal, Karachi campus.",
      legalNote: "Terms aur policies English mein shaya hoti hain, wahi qanooni tor par laagu hain.", contact: "Rabta",
    },
    meta: {
      homeTitle: "Pakish Institute | Online IT aur AI Courses Pakistan mein",
      homeDescription: "Practical AI, web, cloud aur freelancing skills: 1-to-1 ya chhote group mein live online classes, idaron ke liye team training, aur Karachi campus darkhwast par. Muft counselling.",
      coursesTitle: "IT aur AI Courses Roman Urdu mein | Pakish Institute",
      coursesDescription: "Pakish Institute ke tamam courses: muddat, andaazan fees aur seekhne ke tareeqe. 1-to-1 ya group mein live online seekhein.",
    },
  },

  ur: {
    nav: {
      courses: "کورسز", allCourses: "تمام کورسز", training: "تربیت", oneToOne: "ون ٹو ون آن لائن", group: "چھوٹا گروپ آن لائن",
      team: "ٹیم ٹریننگ", counselling: "مفت مشاورت", workshops: "مفت ورکشاپس", campus: "کیمپس (درخواست پر)", fees: "کورسز کی فیس",
      apply: "اپلائی کریں", language: "زبان", womensEmpowerment: "خواتین کو بااختیار بنانا", insights: "مضامین", academy: "اکیڈمی",
    },
    hero: {
      backedBy: "پاکش انسٹیٹیوٹ، 1999 سے پاکش گروپ کی سرپرستی میں",
      h1: "پورے پاکستان میں لائیو آن لائن اور کراچی میں عملی آئی ٹی اور اے آئی کورسز",
      intro: "جنریٹو اے آئی، آٹومیشن، ویب ڈیولپمنٹ، ورڈپریس، کلاؤڈ اور فری لانسنگ سیکھیں، ون ٹو ون یا چھوٹے گروپ میں، ایک تجربہ کار انسٹرکٹر کے ساتھ۔ یا اپنی ٹیم کی تربیت کے لیے ہمیں بلائیں۔ ہر کورس کے آخر میں آپ کے پاس اپنا بنایا ہوا کام ہوتا ہے۔",
      exploreCourses: "کورسز دیکھیں", counsellingCta: "مفت مشاورت لیں",
      reassurance: "واٹس ایپ پر مشاورت مفت ہے۔ ادائیگی سے پہلے فیس تحریری طور پر طے ہوتی ہے۔",
      buildsTitle: "یہاں سیکھنے والے کیا بناتے ہیں", buildsSubtitle: "ہمارے کورس صفحات سے اصل پروجیکٹ۔",
    },
    ways: {
      title: "سیکھنے کا طریقہ منتخب کریں",
      intro: "ہم ہر داخلے کو الگ دیکھ کر منصوبہ بناتے ہیں۔ اپنے مقصد، بجٹ اور وقت کے مطابق طریقہ منتخب کریں؛ باقی تفصیل مفت مشاورت میں آپ کے ساتھ طے ہوتی ہے۔",
      formats: UR_FORMATS,
      workshopsLink: "مفت ویک اینڈ ورکشاپس",
      workspaceTitle: "آپ کا اپنا @pakish.org لرننگ اکاؤنٹ",
      workspaceText: "ادائیگی والے ون ٹو ون اور گروپ پیکجز میں کورس کی مدت کے لیے پاکش کا گوگل ورک اسپیس اکاؤنٹ ملتا ہے (مثلاً yourname@pakish.org)۔ گوگل میٹ، جی میل، ڈرائیو اور ڈاکس، سب ایک پیشہ ورانہ لاگ اِن میں۔",
      gmailNote: "اپنا ذاتی جی میل استعمال کرنا چاہتے ہیں؟ یہ بھی ٹھیک ہے۔ اس سے گوگل میٹ کلاسز میں شامل ہو سکتے ہیں، مگر ورک اسپیس اکاؤنٹ کے فوائد کے بغیر۔",
      counsellingTitle: "اپلائی کرنے سے پہلے مفت مشاورت",
      counsellingText: "واٹس ایپ، فون یا ای میل پر اپنا شوق، مقصد اور وقت بتائیں۔ کچھ بھی ادا کرنے سے پہلے ہم آپ کو کورس، طریقہ اور ایک حقیقت پسندانہ منصوبہ تجویز کرتے ہیں۔",
      feeShort: "دی گئی فیس اندازاً ہے۔", installments: "طویل کورسز کے لیے درخواست پر اقساط ممکن ہیں۔",
    },
    courses: {
      title: "کورسز", intro: "عملی، پروجیکٹ پر مبنی کورسز۔ فیس اندازاً ہے اور مفت مشاورت کے بعد تحریری طور پر طے ہوتی ہے۔",
      duration: "مدت", indicativeFee: "اندازاً فیس", customQuote: "ضرورت کے مطابق قیمت", viewCourse: "کورس دیکھیں",
      whatYouLearn: "آپ کیا سیکھیں گے", whoFor: "یہ کورس کس کے لیے ہے", curriculum: "کورس کے ماڈیولز",
      curriculumNote: "ماڈیولز اور ٹولز کے نام انگریزی میں ہیں، جیسے وہ سافٹ ویئر میں نظر آتے ہیں۔",
      tools: "جو ٹولز آپ استعمال کریں گے", apply: "اس کورس کے لیے اپلائی کریں", askWhatsApp: "واٹس ایپ پر پوچھیں", sampleProject: "نمونہ پروجیکٹ",
      formatsTitle: "یہ کورس کیسے پڑھ سکتے ہیں", feesTitle: "فیس", englishVersion: "مکمل تفصیل انگریزی میں",
    },
    steps: {
      title: "داخلہ کیسے ہوتا ہے",
      items: [
        { title: "مفت مشاورت", description: "واٹس ایپ، فون یا ای میل پر اپنا مقصد بتائیں، یا داخلے کی درخواست بھیجیں۔" },
        { title: "طریقہ اور منصوبہ طے کریں", description: "ون ٹو ون، چھوٹا گروپ، ٹیم یا کیمپس، نیز پلیٹ فارم، شیڈول اور مدت۔" },
        { title: "تحریری فیس آفر", description: "کسی بھی ادائیگی سے پہلے آپ کو تاریخ کے ساتھ حتمی فیس کی آفر ملتی ہے۔" },
        { title: "سیکھنا شروع کریں", description: "ادائیگی کی تصدیق کے بعد آپ کو کلاس شیڈول اور اکیڈمی تک رسائی ملتی ہے۔" },
      ],
    },
    faqTitle: "عام سوالات",
    faqs: [
      { question: "پاکش انسٹیٹیوٹ میں کون داخلہ لے سکتا ہے؟", answer: "طلبہ، کیریئر بدلنے والے، پیشہ ور افراد، فری لانسرز، ٹیمیں اور ادارے، پاکستان اور بیرونِ ملک سے۔ ہمارا اصول سیدھا ہے: ہم پڑھاتے نہیں، سکھاتے ہیں۔ آپ وہ عملی مہارتیں سیکھتے ہیں جو کام پر استعمال ہوں۔" },
      { question: "کلاسز کیسے ہوتی ہیں؟", answer: "زیادہ تر لائیو آن لائن: ون ٹو ون یا چھوٹے گروپ میں گوگل میٹ پر (یا طے ہو تو زوم پر)۔ ادارے اپنے دفتر میں یا آن لائن تربیت لے سکتے ہیں۔ آمنے سامنے سیکھنا ہو تو کراچی کے گلشنِ اقبال کیمپس کے بارے میں پوچھیں، یہ درخواست پر ترتیب دیا جاتا ہے۔" },
      { question: "کورسز کی فیس کتنی ہے؟", answer: "ویب سائٹ پر دی گئی فیس اندازاً ہے۔ حتمی فیس طریقے (ون ٹو ون، گروپ یا ٹیم)، مدت، گروپ کے سائز اور ضرورت کے مطابق تبدیلیوں پر منحصر ہے، اس لیے کم یا زیادہ ہو سکتی ہے۔ مشاورت کے بعد ادائیگی سے پہلے تحریری آفر میں فیس طے ہوتی ہے۔" },
      { question: "کیا گروپ بنا کر فیس کم ہو سکتی ہے؟", answer: "جی ہاں۔ کسی بھی شہر سے دوست، ہم جماعت یا ساتھی گروپ بنا کر لائیو آن لائن سیکھ سکتے ہیں۔ 3 سے 6 افراد کا گروپ عام طور پر فی کس 25 فیصد تک کم فیس ادا کرتا ہے۔ گروپ نہیں ہے؟ ہمیں بتائیں، ہم آپ کو کسی گروپ میں شامل کرنے کی کوشش کریں گے۔" },
      { question: "کیا مجھے @pakish.org اکاؤنٹ ملے گا؟", answer: "ادائیگی والے ون ٹو ون اور گروپ پیکجز میں کورس کی مدت کے لیے پاکش گوگل ورک اسپیس اکاؤنٹ ملتا ہے، جس میں گوگل میٹ، جی میل، ڈرائیو اور ڈاکس شامل ہیں۔ آپ اپنے ذاتی جی میل سے بھی شامل ہو سکتے ہیں، مگر ورک اسپیس کے فوائد کے بغیر۔" },
      { question: "کیا آپ ہمارے دفتر کے عملے کو تربیت دے سکتے ہیں؟", answer: "جی ہاں۔ ہم دفاتر اور اداروں کے لیے اے آئی اور ڈیجیٹل مہارتوں کی تربیت کرتے ہیں، آپ کی ٹیم کے اصل کام کے مطابق۔ ہمارا انسٹرکٹر کراچی میں آپ کے دفتر آ سکتا ہے، یا ہم کہیں بھی ٹیموں کے لیے گوگل میٹ پر سیشن کرتے ہیں۔" },
      { question: "سمجھ نہیں آ رہا کون سا کورس لوں۔ کیا آپ مدد کریں گے؟", answer: "جی ہاں، مشاورت مفت ہے۔ واٹس ایپ پر اپنا شوق، مقصد اور دستیاب وقت بتائیں، ہم آپ کے مطابق کورس اور طریقہ تجویز کریں گے۔" },
      { question: "کراچی کیمپس کہاں ہے؟", answer: "ہمارا کیمپس مین یونیورسٹی روڈ، گلشنِ اقبال، کراچی میں ہے۔ کیمپس پر سیکھنا درخواست پر ترتیب دیا جاتا ہے، اور یہاں مفت ویک اینڈ ورکشاپس بھی ہوتی ہیں۔ آنے سے پہلے واٹس ایپ پر رابطہ کریں۔" },
    ],
    fees: {
      title: "کورسز کی فیس اور مدت", metaTitle: "کورسز کی فیس اور مدت | پاکش انسٹیٹیوٹ",
      intro: "نیچے دی گئی فیس اندازاً ہے، تاکہ آپ بجٹ کے مطابق کورس منتخب کر سکیں۔ حتمی فیس طریقے (ون ٹو ون، گروپ یا ٹیم)، مدت، گروپ کے سائز اور نصاب میں تبدیلی پر منحصر ہے، اس لیے کم یا زیادہ ہو سکتی ہے۔ مفت مشاورت کے بعد تحریری آفر میں فیس طے ہوتی ہے، ادائیگی اس کے بعد ہوتی ہے۔",
      course: "کورس", groupNote: "3 سے 6 افراد کا گروپ عام طور پر فی کس 25 فیصد تک کم فیس ادا کرتا ہے۔ ادائیگی والے ون ٹو ون اور گروپ پیکجز میں @pakish.org گوگل ورک اسپیس اکاؤنٹ بھی ملتا ہے۔",
    },
    campus: {
      title: "گلشنِ اقبال، کراچی میں پاکش انسٹیٹیوٹ کا کیمپس", metaTitle: "گلشنِ اقبال کراچی کیمپس | پاکش انسٹیٹیوٹ",
      intro: "آمنے سامنے سیکھنا پسند ہے؟ مین یونیورسٹی روڈ پر ہمارے کیمپس میں بالمشافہ تربیت درخواست پر ترتیب دی جاتی ہے۔",
      paragraphs: [
        "گلشنِ اقبال کا کیمپس پاکش انسٹیٹیوٹ کا کراچی کا مرکز ہے، جس کی پشت پر 1999 سے پاکش گروپ ہے۔ یہاں درخواست پر کیمپس کلاسز، مفت ویک اینڈ ورکشاپس اور سیکھنے والوں اور اداروں سے ملاقاتیں ہوتی ہیں۔",
        "ہم ہر داخلے کو الگ دیکھ کر منصوبہ بناتے ہیں۔ اگر آپ بالمشافہ کلاس چاہتے ہیں تو مفت مشاورت میں بتائیں۔ جب انسٹرکٹر اور مناسب وقت دستیاب ہو، کیمپس سیشن ترتیب دیے جاتے ہیں۔ فیس کا طریقہ وہی ہے جو آن لائن کا ہے۔",
      ],
      address: "مین یونیورسٹی روڈ، گلشنِ اقبال، کراچی", cta: "کیمپس کے بارے میں پوچھیں",
    },
    admission: {
      title: "داخلے کے لیے اپلائی کریں", metaTitle: "داخلہ | پاکش انسٹیٹیوٹ",
      intro: "اپلائی کرنا مفت ہے اور یہ کوئی خریداری نہیں۔ بتائیں آپ کیا اور کیسے سیکھنا چاہتے ہیں: ون ٹو ون، چھوٹا گروپ، ٹیم ٹریننگ یا کیمپس۔ ہم مفت مشاورت کے لیے کال یا پیغام کریں گے، منصوبہ طے کریں گے، اور ادائیگی سے پہلے تحریری طور پر فیس بھیجیں گے۔",
      whatsappTitle: "سب سے آسان: واٹس ایپ", whatsappText: "اپنا نام، شہر، پسندیدہ کورس اور سیکھنے کا طریقہ واٹس ایپ پر بھیج دیں۔ ہم جلد جواب دیتے ہیں۔",
      formTitle: "یا آن لائن فارم پُر کریں", formNote: "فارم پُر کرنا آسان ہے: نام، واٹس ایپ نمبر، کورس اور سیکھنے کا طریقہ۔ بس ایک منٹ لگتا ہے۔",
      policyNote: "ادائیگی سے پہلے شرائط اور ادائیگی و منسوخی کی پالیسی ضرور پڑھیں (انگریزی نسخہ قانونی طور پر لاگو ہے)۔",
    },
    footer: {
      tagline: "پورے پاکستان میں عملی آئی ٹی اور اے آئی مہارتیں: ون ٹو ون اور چھوٹے گروپ میں لائیو آن لائن، ٹیم ٹریننگ، اور درخواست پر گلشنِ اقبال، کراچی کیمپس۔",
      legalNote: "شرائط اور پالیسیاں انگریزی میں شائع ہوتی ہیں، وہی قانونی طور پر لاگو ہیں۔", contact: "رابطہ",
    },
    meta: {
      homeTitle: "پاکش انسٹیٹیوٹ | پاکستان میں آن لائن آئی ٹی اور اے آئی کورسز",
      homeDescription: "عملی اے آئی، ویب، کلاؤڈ اور فری لانسنگ مہارتیں: ون ٹو ون یا چھوٹے گروپ میں لائیو آن لائن کلاسز، اداروں کے لیے ٹیم ٹریننگ، اور درخواست پر کراچی کیمپس۔ مفت مشاورت۔",
      coursesTitle: "آئی ٹی اور اے آئی کورسز | پاکش انسٹیٹیوٹ",
      coursesDescription: "پاکش انسٹیٹیوٹ کے تمام کورسز: مدت، اندازاً فیس اور سیکھنے کے طریقے۔ ون ٹو ون یا گروپ میں لائیو آن لائن سیکھیں۔",
    },
  },
};

/** Site chrome (footer, theme toggle, menu) labels. */
export interface ChromeCopy {
  quickLinks: string;
  contact: string;
  social: string;
  authorizedPartner: string;
  infrastructurePartner: string;
  rights: string;
  dark: string;
  light: string;
  toggleTheme: string;
  openMenu: string;
  languageNav: string;
  links: {
    courses: string;
    admission: string;
    help: string;
    studentGuide: string;
    payment: string;
    womensEmpowerment: string;
    academy: string;
    insights: string;
    privacy: string;
    agents: string;
    terms: string;
    refund: string;
    contact: string;
    faq: string;
  };
}

export const CHROME_COPY: Record<Locale, ChromeCopy> = {
  en: {
    quickLinks: "Quick Links",
    contact: "Contact",
    social: "Social",
    authorizedPartner: "Authorized Partner",
    infrastructurePartner: "Primary Infrastructure Partner",
    rights: "All rights reserved.",
    dark: "Dark",
    light: "Light",
    toggleTheme: "Toggle theme",
    openMenu: "Open menu",
    languageNav: "Language",
    links: {
      courses: "Courses", admission: "Admission", help: "Help", studentGuide: "Student Guide", payment: "Payment Methods",
      womensEmpowerment: "Women's Empowerment", academy: "Academy Login", insights: "Insights", privacy: "Privacy",
      agents: "AI Agents & A2A", terms: "Terms", refund: "Payment & Cancellation", contact: "Contact", faq: "FAQ",
    },
  },
  rur: {
    quickLinks: "Ahem links",
    contact: "Rabta",
    social: "Social media",
    authorizedPartner: "Mujaz partner",
    infrastructurePartner: "Bunyadi infrastructure partner",
    rights: "Jumla huqooq mehfooz hain.",
    dark: "Dark",
    light: "Light",
    toggleTheme: "Dark ya light mode badlein",
    openMenu: "Menu kholein",
    languageNav: "Zaban",
    links: {
      courses: "Courses", admission: "Admission", help: "Madad", studentGuide: "Student Guide (English)", payment: "Payment ke tareeqe",
      womensEmpowerment: "Women's Empowerment", academy: "Academy login", insights: "Mazameen (Insights)", privacy: "Privacy (English)",
      agents: "AI Agents aur A2A (English)", terms: "Terms", refund: "Payment aur Cancellation", contact: "Rabta", faq: "Aam sawalaat",
    },
  },
  ur: {
    quickLinks: "اہم لنکس",
    contact: "رابطہ",
    social: "سوشل میڈیا",
    authorizedPartner: "مجاز شراکت دار",
    infrastructurePartner: "بنیادی انفراسٹرکچر پارٹنر",
    rights: "جملہ حقوق محفوظ ہیں۔",
    dark: "ڈارک",
    light: "لائٹ",
    toggleTheme: "ڈارک یا لائٹ موڈ بدلیں",
    openMenu: "مینو کھولیں",
    languageNav: "زبان",
    links: {
      courses: "کورسز", admission: "داخلہ", help: "مدد", studentGuide: "طلبہ کی رہنمائی (انگریزی)", payment: "ادائیگی کے طریقے",
      womensEmpowerment: "خواتین کو بااختیار بنانا", academy: "اکیڈمی لاگ اِن", insights: "مضامین", privacy: "رازداری (انگریزی)",
      agents: "اے آئی ایجنٹس اور A2A (انگریزی)", terms: "شرائط", refund: "ادائیگی اور منسوخی", contact: "رابطہ", faq: "عام سوالات",
    },
  },
};
