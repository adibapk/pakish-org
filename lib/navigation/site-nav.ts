import { ACADEMY_LOGIN_URL } from "@/lib/academy";
import { getAllCourses } from "@/lib/courses";
import { WORKSHOP_PATH } from "@/lib/workshops";

export interface NavLink {
  href: string;
  label: string;
  description?: string;
  external?: boolean;
}

export const TRAINING_LINKS: NavLink[] = [
  {
    href: "/admission?training=live-online",
    label: "1-to-1 Live Online",
    description: "A dedicated instructor on Google Meet or Zoom, on your schedule.",
  },
  {
    href: "/admission?training=group-online",
    label: "Small Group Online",
    description: "Learn with friends or colleagues from any city and pay less per person.",
  },
  {
    href: "/admission?training=office-team",
    label: "Team Training",
    description: "AI and digital skills for your staff, at your office or online.",
  },
  {
    href: "/?subject=counselling#contact",
    label: "Free Counselling",
    description: "Not sure what to learn? Tell us your goals and we will suggest a plan.",
  },
  {
    href: WORKSHOP_PATH,
    label: "Free Workshops",
    description: "Free introductory workshops on weekends at our Karachi campus.",
  },
  {
    href: "/campus/gulshan-e-iqbal",
    label: "Campus (on request)",
    description: "Face-to-face learning in Gulshan-e-Iqbal, Karachi, arranged on request.",
  },
];

export const DESKTOP_PRIMARY_LINKS: NavLink[] = [
  { href: "/womens-empowerment", label: "Women's Empowerment" },
  { href: "/insights", label: "Insights" },
  {
    href: ACADEMY_LOGIN_URL,
    label: "Academy",
    external: true,
  },
];

export const MOBILE_SUPPORT_LINKS: NavLink[] = [
  { href: "/admission", label: "Apply for Admission" },
  { href: "/help", label: "Help" },
  { href: "/payment-methods", label: "Payment Methods" },
  { href: "/terms", label: "Terms" },
  { href: "/refund-policy", label: "Payment & Cancellation" },
  { href: "/#faq", label: "FAQ" },
];

export function getCourseNavItems() {
  return getAllCourses().map((course) => ({
    href: `/courses/${course.slug}`,
    title: course.shortTitle,
    description: course.summary,
  }));
}

export function resolveNavHref(href: string, pathname: string) {
  if (href.startsWith("#")) {
    return pathname === "/" ? href : `/${href}`;
  }
  if (href.startsWith("http") || href.startsWith("/")) {
    if (href.startsWith("/#") && pathname !== "/") {
      return href;
    }
    return href;
  }
  return href;
}

export function isNavActive(href: string, pathname: string) {
  if (href.startsWith("http")) return false;
  const normalized = resolveNavHref(href, pathname);
  if (normalized.includes("#")) return false;
  if (normalized === "/") return pathname === "/";
  return pathname === normalized || pathname.startsWith(`${normalized}/`);
}
