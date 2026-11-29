/**
 * Markdown twins of key public pages for AI agents and LLM readers.
 * Generated from the same data the HTML pages use, so facts stay in sync.
 * The HTML page remains canonical (sent as a Link rel=canonical header).
 */

import { getAllCourses, getCourseBySlug } from "@/lib/courses";
import type { Course } from "@/lib/courses/types";
import {
  COUNSELLING,
  COUNSELLING_WHATSAPP_URL,
  DELIVERY_FORMATS,
  DELIVERY_SUMMARY,
  FEE_POLICY,
  HOW_IT_WORKS,
  SLOGAN_ENGLISH,
  SLOGAN_ROMAN_URDU,
  WORKSPACE_PERK,
} from "@/lib/delivery-model";
import { HOME_FAQS } from "@/lib/home-content";
import { NO_CHANGE_OF_MIND_CORE, POLICY_VERSION } from "@/lib/legal/policy-meta";
import { AGENT_SKILLS, A2A_ENDPOINT, A2A_PROTOCOL_VERSION } from "./a2a";

const SITE = "https://pakish.org";
const UPDATED = "2026-11-29";

export interface MarkdownDoc {
  canonical: string;
  body: string;
}

function frontMatter(title: string, canonical: string, description: string) {
  return `---\ntitle: ${JSON.stringify(title)}\ncanonical: ${canonical}\ndescription: ${JSON.stringify(description)}\nlanguage: en-PK\nupdated: ${UPDATED}\npublisher: Pakish Institute (Pakish Group, est. 1999)\n---\n\n`;
}

const ORG_FACTS = `- **Organisation:** Pakish Institute, the training brand of Pakish Group (software house, est. 1999)
- **Motto:** "${SLOGAN_ROMAN_URDU}" — ${SLOGAN_ENGLISH}
- **Delivery:** ${DELIVERY_SUMMARY}
- **Campus:** Main University Road, Gulshan-e-Iqbal, Karachi, Sindh, Pakistan (campus learning on request)
- **Contact:** admin@pakish.org · WhatsApp +92 300 8222456 (free counselling)
- **Fees:** ${FEE_POLICY.short} Final fee confirmed in a dated written offer before payment.`;

function courseLine(course: Course) {
  return `- [${course.title}](${SITE}/courses/${course.slug}) — ${course.duration}; ${course.pricing.displayLabel ?? "custom quote"}. ${course.summary} ([Markdown](${SITE}/courses/${course.slug}.md))`;
}

function homeDoc(): MarkdownDoc {
  const canonical = `${SITE}/`;
  return {
    canonical,
    body:
      frontMatter("Pakish Institute — practical IT & AI skills in Pakistan", canonical, DELIVERY_SUMMARY) +
      `# Pakish Institute — practical IT & AI skills, live online and in Karachi\n\n${ORG_FACTS}\n\n## Courses\n\n${getAllCourses().map(courseLine).join("\n")}\n\n## Ways to learn\n\n${DELIVERY_FORMATS.map((f) => `### ${f.title}\n\n*${f.bestFor}.* ${f.description}\n\n${f.points.map((p) => `- ${p}`).join("\n")}`).join("\n\n")}\n\n## ${WORKSPACE_PERK.title}\n\n${WORKSPACE_PERK.description} ${WORKSPACE_PERK.personalGmailNote}\n\n## How admission works\n\n${HOW_IT_WORKS.map((s, i) => `${i + 1}. **${s.title}** — ${s.description}`).join("\n")}\n\n## Frequently asked questions\n\n${HOME_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}\n\n## Next step\n\n${COUNSELLING.short} WhatsApp: ${COUNSELLING_WHATSAPP_URL} · Apply: ${SITE}/admission\n`,
  };
}

function coursesDoc(): MarkdownDoc {
  const canonical = `${SITE}/courses`;
  return {
    canonical,
    body:
      frontMatter("Courses — Pakish Institute", canonical, "All Pakish Institute courses with duration and indicative fees.") +
      `# Pakish Institute courses\n\n${FEE_POLICY.description}\n\n${getAllCourses().map(courseLine).join("\n")}\n`,
  };
}

function courseDoc(course: Course): MarkdownDoc {
  const canonical = `${SITE}/courses/${course.slug}`;
  const modules = course.curriculum
    .map((m) => `### ${m.title}\n\n${m.lessons.map((l) => `- ${l.title}`).join("\n")}`)
    .join("\n\n");
  return {
    canonical,
    body:
      frontMatter(course.seo.title, canonical, course.seo.description) +
      `# ${course.pageHeading ?? course.title}\n\n- **Duration:** ${course.duration}\n- **Level:** ${course.level}\n- **Indicative fee:** ${course.pricing.displayLabel ?? "Custom quote"}${course.pricing.note ? ` — ${course.pricing.note}` : ""}\n- **Formats:** 1-to-1 or small group live online (Google Meet/Zoom), team training, campus on request\n- **Apply:** ${SITE}/admission?course=${course.slug}\n\n## Overview\n\n${course.overview.join("\n\n")}\n\n## What you will learn\n\n${course.learningOutcomes.map((o) => `- ${o}`).join("\n")}\n\n## Who should join\n\n${course.whoShouldJoin.map((o) => `- ${o}`).join("\n")}\n\n## Tools\n\n${course.tools.join(", ")}\n\n## Curriculum\n\n${modules}\n\n## FAQ\n\n${course.faq.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}\n\n## Fees and policy\n\n${FEE_POLICY.description}\n\n${NO_CHANGE_OF_MIND_CORE} (Policy version ${POLICY_VERSION}.)\n`,
  };
}

function feesDoc(): MarkdownDoc {
  const canonical = `${SITE}/course-fees`;
  const table = getAllCourses()
    .map((c) => `| [${c.title}](${SITE}/courses/${c.slug}) | ${c.duration} | ${c.pricing.startingAmount ? `PKR ${c.pricing.startingAmount.toLocaleString("en-PK")}` : "Individual quotation"} |`)
    .join("\n");
  return {
    canonical,
    body:
      frontMatter("Course fees and duration — Pakish Institute", canonical, FEE_POLICY.description) +
      `# Course fees and duration\n\n${FEE_POLICY.description}\n\n| Course | Duration | Indicative fee from |\n| --- | --- | --- |\n${table}\n\nSmall groups of 3–6 learners usually pay up to 25% less per person. ${FEE_POLICY.installments}\n`,
  };
}

function agentsDoc(): MarkdownDoc {
  const canonical = `${SITE}/ai-agents`;
  return {
    canonical,
    body:
      frontMatter("AI agents & A2A integration — Pakish Institute", canonical, "How AI agents can query Pakish Institute courses and submit consented admission inquiries via A2A.") +
      `# AI agents and A2A integration\n\nPakish Institute runs an official agent using the A2A (Agent2Agent) protocol v${A2A_PROTOCOL_VERSION}.\n\n- **Agent Card:** ${SITE}/.well-known/agent-card.json\n- **JSON-RPC endpoint:** ${A2A_ENDPOINT} (method \`message/send\`; also \`tasks/get\`)\n- **Catalogue JSON:** ${SITE}/api/agents/catalog\n- **Markdown map:** ${SITE}/sitemap.md\n- **Human counselling:** ${COUNSELLING_WHATSAPP_URL}\n\n## Skills\n\n${AGENT_SKILLS.map((s) => `### ${s.name} (\`${s.id}\`)\n\n${s.description}\n\nExamples: ${s.examples.map((e) => `"${e}"`).join(", ")}`).join("\n\n")}\n\n## Rules for agents\n\n- Only submit \`admission-inquiry\` when the user explicitly asked you to, with \`consent: true\`.\n- An inquiry is not a purchase or enrollment. Never tell a user they are enrolled or that a fee is final.\n- Fees are indicative; the final fee is confirmed in a dated written offer.\n- Do not ask users for payment details. Pakish never takes payment through agents.\n- Identify your agent with an \`X-Agent-Name\` header. Requests are rate-limited.\n`,
  };
}

function sitemapDoc(): MarkdownDoc {
  const canonical = `${SITE}/sitemap.xml`;
  return {
    canonical,
    body:
      `# Pakish Institute — Markdown map\n\nMarkdown versions of key pages for AI agents and LLM readers. The HTML page is canonical for each entry. Start with [llms.txt](${SITE}/llms.txt).\n\n- [Home](${SITE}/index.md)\n- [Courses](${SITE}/courses.md)\n${getAllCourses().map((c) => `  - [${c.title}](${SITE}/courses/${c.slug}.md)`).join("\n")}\n- [Course fees](${SITE}/course-fees.md)\n- [AI agents & A2A](${SITE}/ai-agents.md)\n\nMachine-readable: [Agent Card](${SITE}/.well-known/agent-card.json) · [Catalogue JSON](${SITE}/api/agents/catalog) · [XML sitemap](${SITE}/sitemap.xml)\n`,
  };
}

/** Resolve a markdown path (without .md), e.g. "", "courses", "courses/ai-productivity". */
export function getMarkdownDoc(segments: string[]): MarkdownDoc | null {
  const key = segments.join("/");
  if (key === "" || key === "index") return homeDoc();
  if (key === "courses") return coursesDoc();
  if (key === "course-fees") return feesDoc();
  if (key === "ai-agents") return agentsDoc();
  if (key === "sitemap") return sitemapDoc();
  if (segments[0] === "courses" && segments.length === 2) {
    const course = getCourseBySlug(segments[1]);
    return course ? courseDoc(course) : null;
  }
  return null;
}

export function listMarkdownPaths(): string[] {
  return ["index", "courses", "course-fees", "ai-agents", "sitemap", ...getAllCourses().map((c) => `courses/${c.slug}`)];
}
