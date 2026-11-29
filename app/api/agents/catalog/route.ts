import { NextResponse } from "next/server";
import { buildAgentCard } from "@/lib/agents/a2a";
import { getAllCourses } from "@/lib/courses";
import { DELIVERY_FORMATS, DELIVERY_SUMMARY, FEE_POLICY, HOW_IT_WORKS, WORKSPACE_PERK } from "@/lib/delivery-model";
import { POLICY_VERSION, REFUND_POLICY_URL, TERMS_URL } from "@/lib/legal/policy-meta";

export const dynamic = "force-static";

const SITE = "https://pakish.org";

/** Machine-readable catalogue for agents and integrations (read-only). */
export function GET() {
  const body = {
    organization: {
      name: "Pakish Institute",
      parent: "Pakish Group (est. 1999)",
      url: SITE,
      email: "admin@pakish.org",
      whatsapp: "+92 300 8222456",
      address: "Main University Road, Gulshan-e-Iqbal, Karachi, Sindh, Pakistan",
    },
    delivery: { summary: DELIVERY_SUMMARY, formats: DELIVERY_FORMATS, workspaceAccount: WORKSPACE_PERK, admissionSteps: HOW_IT_WORKS },
    fees: FEE_POLICY,
    policies: { version: POLICY_VERSION, terms: TERMS_URL, paymentAndCancellation: REFUND_POLICY_URL },
    courses: getAllCourses().map((course) => ({
      slug: course.slug,
      title: course.title,
      summary: course.summary,
      category: course.category,
      level: course.level,
      duration: course.duration,
      indicativeFee: course.pricing.displayLabel ?? null,
      indicativeFeeFromPKR: course.pricing.startingAmount ?? null,
      tools: course.tools,
      learningOutcomes: course.learningOutcomes,
      url: `${SITE}/courses/${course.slug}`,
      markdown: `${SITE}/courses/${course.slug}.md`,
      apply: `${SITE}/admission?course=${course.slug}`,
    })),
    a2a: { agentCard: `${SITE}/.well-known/agent-card.json`, endpoint: buildAgentCard().url },
  };
  return NextResponse.json(body, {
    headers: { "Cache-Control": "public, max-age=3600", "Access-Control-Allow-Origin": "*" },
  });
}
