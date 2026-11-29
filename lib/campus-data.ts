export type CampusStatus = "operational" | "planned";

export interface CampusNeed {
  item: string;
  quantity?: string;
}

export interface CampusData {
  slug: string;
  shortName: string;
  status: CampusStatus;
  location: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  needs?: CampusNeed[];
  donated?: string[];
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  ogKey: string;
  /** Planned-campus status bullets (no classes, admissions, etc.). */
  operationalStatus?: string[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export const karachiCampus: CampusData = {
  slug: "gulshan-e-iqbal",
  shortName: "Karachi",
  status: "operational",
  location: "Gulshan-e-Iqbal, Main University Road, Karachi",
  streetAddress: "Main University Road, Gulshan-e-Iqbal",
  addressLocality: "Karachi",
  addressRegion: "Sindh",
  heroTitle: "IT & AI Courses in Gulshan-e-Iqbal, Karachi",
  heroSubtitle:
    "Prefer to learn face to face? Pakish Institute arranges in-person training at our Main University Road campus on request. Most learners study live online 1-to-1 or in small groups; tell us what suits you during free counselling.",
  aboutTitle: "About the Karachi Campus",
  aboutParagraphs: [
    "Our Gulshan-e-Iqbal campus on Main University Road is the Karachi base of Pakish Institute, backed by Pakish Group since 1999. We use it for campus learning on request, free weekend workshops and in-person meetings with learners and organisations.",
    "We plan every admission case by case. If you prefer in-person classes, tell us during free counselling — we arrange campus sessions when an instructor and a suitable time are available. Fees follow the same indicative approach as online learning and are confirmed in a written offer.",
  ],
  metaTitle: "IT & AI Courses in Gulshan-e-Iqbal, Karachi | Pakish Institute",
  metaDescription:
    "Pakish Institute campus in Gulshan-e-Iqbal, Karachi: in-person AI, IT, web development and freelancing training on request, free weekend workshops, and free counselling.",
  primaryKeyword: "IT and AI courses in Gulshan-e-Iqbal Karachi",
  ogKey: "campus-gulshan-e-iqbal",
};

export const lodhranCampus: CampusData = {
  slug: "lodhran",
  shortName: "Lodhran",
  status: "planned",
  location: "Chak No. 319, Dunyapur, Lodhran",
  streetAddress: "Chak No. 319, Dunyapur",
  addressLocality: "Lodhran",
  addressRegion: "Punjab",
  heroTitle: "Our Future Plan for a Lodhran Digital Skills Campus",
  heroSubtitle:
    "Pakish Institute has land available at Chak No. 319, Dunyapur, Lodhran and is assessing a future rural digital-skills campus to support underserved communities in South Punjab.",
  aboutTitle: "Future campus planning",
  aboutParagraphs: [
    "Pakish Institute is planning and assessing a future digital-skills campus at Chak No. 319, Dunyapur, Lodhran. The long-term intent is to expand practical IT and AI training access for rural learners and local communities when facilities and operations are ready.",
    "This page describes a future initiative only. Pakish Institute does not promise admissions, scholarships, jobs, or an opening date for Lodhran. Verified updates will be published when the campus is operational.",
  ],
  operationalStatus: [
    "No current classes or cohort schedules at Lodhran",
    "No admissions, campus visits, or opening date announced",
    "Live online courses and Karachi campus remain the current delivery options",
  ],
  primaryCta: { label: "Explore Live Online Courses", href: "/courses" },
  secondaryCta: {
    label: "Register Interest in the Future Plan",
    href: "/?subject=lodhran-future-plan#contact",
  },
  metaTitle: "Planned Lodhran Digital Skills Campus | Pakish Institute",
  metaDescription:
    "Pakish Institute is assessing a future digital-skills campus at Chak No. 319, Dunyapur, Lodhran. No classes or admissions are open yet.",
  primaryKeyword: "planned Lodhran digital skills campus",
  ogKey: "campus-lodhran",
};

export const operationalCampuses = [karachiCampus];
