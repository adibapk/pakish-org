/**
 * Pakish Institute A2A (Agent2Agent) agent — protocol v0.3.0, JSON-RPC 2.0.
 * Spec: https://a2a-protocol.org/latest/specification/
 *
 * Deterministic, read-mostly agent. The only write skill is
 * `admission-inquiry`, which requires explicit user consent and creates a
 * normal admission lead (not a purchase or enrollment).
 */

import { randomUUID } from "crypto";
import { getAllCourses, getCourseBySlug } from "@/lib/courses";
import type { Course, CourseSlug } from "@/lib/courses/types";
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
import {
  NO_CHANGE_OF_MIND_CORE,
  POLICY_VERSION,
  REFUND_POLICY_URL,
  TERMS_URL,
} from "@/lib/legal/policy-meta";
import { PAYMENT_CONFIRMATION } from "@/lib/payment-methods";
import {
  formatSessionTime,
  getUpcomingWorkshopDays,
  workshop,
} from "@/lib/workshops";

export const A2A_PROTOCOL_VERSION = "0.3.0";
export const SITE = "https://pakish.org";
export const A2A_ENDPOINT = `${SITE}/api/a2a`;
export const AGENT_HUB_URL = `${SITE}/ai-agents`;
export const AGENT_VERSION = "1.0.0";

// ---------------------------------------------------------------------------
// Agent Card
// ---------------------------------------------------------------------------

export interface AgentSkill {
  id: string;
  name: string;
  description: string;
  tags: string[];
  examples: string[];
  inputModes: string[];
  outputModes: string[];
}

export const AGENT_SKILLS: AgentSkill[] = [
  {
    id: "course-catalog",
    name: "Course catalogue",
    description:
      "List Pakish Institute courses or return one course with duration, level, tools, learning outcomes, curriculum modules, indicative fee and page URL. Data part: {\"skill\":\"course-catalog\",\"courseSlug\"?: string}.",
    tags: ["courses", "catalogue", "AI", "web development", "WordPress", "cloud", "freelancing", "Business English"],
    examples: ["List all courses", "Tell me about the AI Productivity course", "What does the full stack course cover?"],
    inputModes: ["text/plain", "application/json"],
    outputModes: ["text/plain", "application/json"],
  },
  {
    id: "course-recommendation",
    name: "Course recommendation (counselling helper)",
    description:
      "Suggest suitable courses from a learner's interests and goals, and point to free human counselling on WhatsApp. Data part: {\"skill\":\"course-recommendation\",\"interests\": string}.",
    tags: ["counselling", "career advice", "recommendation"],
    examples: ["I want to start freelancing, which course?", "I work in an office and want to use AI better"],
    inputModes: ["text/plain", "application/json"],
    outputModes: ["text/plain", "application/json"],
  },
  {
    id: "fee-estimate",
    name: "Indicative fee estimate",
    description:
      "Return the indicative fee for a course and format (1-to-1, small group with group size, team). Fees are indicative; the final fee is confirmed in a dated written offer. Data part: {\"skill\":\"fee-estimate\",\"courseSlug\": string, \"format\"?: \"one-to-one\"|\"small-group\"|\"organisation\", \"groupSize\"?: number}.",
    tags: ["fees", "price", "PKR", "group discount"],
    examples: ["How much is the WordPress course for a group of 4?", "Fee for 1-to-1 cloud DevOps"],
    inputModes: ["text/plain", "application/json"],
    outputModes: ["text/plain", "application/json"],
  },
  {
    id: "delivery-options",
    name: "Learning formats and platforms",
    description:
      "Explain 1-to-1 live online, small group live online, team/organisation training, campus learning on request, Google Meet/Zoom, the @pakish.org Workspace account and the admission steps.",
    tags: ["online classes", "Google Meet", "Zoom", "group classes", "corporate training", "Karachi campus"],
    examples: ["Can I study online from Lahore?", "Do you train office staff?"],
    inputModes: ["text/plain", "application/json"],
    outputModes: ["text/plain", "application/json"],
  },
  {
    id: "workshops",
    name: "Free weekend workshops",
    description: "Return the next free weekend workshop dates, sessions and venue in Karachi, with the registration URL.",
    tags: ["workshops", "free", "Karachi", "weekend"],
    examples: ["When is the next free workshop?"],
    inputModes: ["text/plain", "application/json"],
    outputModes: ["text/plain", "application/json"],
  },
  {
    id: "policies",
    name: "Terms and payment policy",
    description: "Summarise the admission, payment and cancellation policy with links to the binding pages.",
    tags: ["terms", "refund", "payment", "policy"],
    examples: ["Can I get a refund?", "When should I pay?"],
    inputModes: ["text/plain", "application/json"],
    outputModes: ["text/plain", "application/json"],
  },
  {
    id: "admission-inquiry",
    name: "Submit an admission inquiry (with user consent)",
    description:
      "Create a free admission inquiry on behalf of a user who has explicitly asked you to. Requires consent=true and the user's fullName, whatsapp, courseSlug and format. This is not a purchase or enrollment: Pakish staff contact the learner for counselling and send a written fee offer. Data part: {\"skill\":\"admission-inquiry\",\"consent\":true,\"fullName\":string,\"whatsapp\":string,\"email\"?:string,\"courseSlug\":string,\"format\":\"one-to-one\"|\"small-group\"|\"organisation\"|\"campus\",\"groupSize\"?:number,\"platform\"?:\"google-meet\"|\"zoom\",\"message\"?:string}.",
    tags: ["admission", "apply", "inquiry", "lead"],
    examples: ["Apply for the AI Productivity course for me as a 1-to-1 learner"],
    inputModes: ["application/json"],
    outputModes: ["application/json", "text/plain"],
  },
];

export function buildAgentCard() {
  return {
    protocolVersion: A2A_PROTOCOL_VERSION,
    name: "Pakish Institute Admissions & Course Agent",
    description:
      "Official agent of Pakish Institute (pakish.org), a practical IT, AI and professional-skills training institute in Pakistan backed by Pakish Group (est. 1999). Answers questions about courses, indicative fees, learning formats (1-to-1 or small-group live online, team training, Karachi campus on request), free workshops and policies, and can submit a consented admission inquiry.",
    url: A2A_ENDPOINT,
    preferredTransport: "JSONRPC",
    additionalInterfaces: [{ url: A2A_ENDPOINT, transport: "JSONRPC" }],
    version: AGENT_VERSION,
    provider: { organization: "Pakish Institute (Pakish Group)", url: SITE },
    documentationUrl: AGENT_HUB_URL,
    iconUrl: `${SITE}/icon.svg`,
    capabilities: { streaming: false, pushNotifications: false, stateTransitionHistory: false },
    defaultInputModes: ["text/plain", "application/json"],
    defaultOutputModes: ["text/plain", "application/json"],
    skills: AGENT_SKILLS,
    supportsAuthenticatedExtendedCard: false,
  };
}

// ---------------------------------------------------------------------------
// JSON-RPC types
// ---------------------------------------------------------------------------

export interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: unknown;
}

type Part =
  | { kind: "text"; text: string }
  | { kind: "data"; data: Record<string, unknown> }
  | { kind: "file"; file: unknown };

export interface A2AMessage {
  kind: "message";
  role: "user" | "agent";
  messageId: string;
  parts: Part[];
  contextId?: string;
  taskId?: string;
  metadata?: Record<string, unknown>;
}

export const RPC_ERRORS = {
  parse: { code: -32700, message: "Parse error" },
  invalidRequest: { code: -32600, message: "Invalid Request" },
  methodNotFound: { code: -32601, message: "Method not found" },
  invalidParams: { code: -32602, message: "Invalid params" },
  internal: { code: -32603, message: "Internal error" },
  taskNotFound: { code: -32001, message: "Task not found" },
  taskNotCancelable: { code: -32002, message: "Task cannot be canceled" },
  pushNotSupported: { code: -32003, message: "Push Notification is not supported" },
  unsupportedOperation: { code: -32004, message: "This operation is not supported" },
  contentType: { code: -32005, message: "Incompatible content types" },
} as const;

export class RpcError extends Error {
  constructor(public readonly code: number, message: string, public readonly data?: unknown) {
    super(message);
  }
}

// ---------------------------------------------------------------------------
// Skill handlers
// ---------------------------------------------------------------------------

export interface SkillResult {
  skill: string;
  text: string;
  data: Record<string, unknown>;
  /** for analytics only */
  course?: string;
  requestId?: string;
  ok: boolean;
}

export interface SkillContext {
  agentName: string;
  createInquiry?: (input: InquiryInput) => Promise<{ requestId: string; courseTitle: string }>;
}

export interface InquiryInput {
  fullName: string;
  whatsapp: string;
  email?: string;
  courseSlug: CourseSlug;
  trainingPreference: "live-online" | "group-online" | "office-team" | "in-center";
  groupSize?: number;
  platformPreference?: "google-meet" | "zoom" | "other" | "not-sure";
  message?: string;
  agentName: string;
}

function courseUrl(course: Course) {
  return `${SITE}/courses/${course.slug}`;
}

function courseSummary(course: Course) {
  return {
    slug: course.slug,
    title: course.title,
    summary: course.summary,
    category: course.category,
    level: course.level,
    duration: course.duration,
    indicativeFee: course.pricing.displayLabel ?? null,
    indicativeFeeFromPKR: course.pricing.startingAmount ?? null,
    url: courseUrl(course),
    markdown: `${courseUrl(course)}.md`,
    applyUrl: `${SITE}/admission?course=${course.slug}`,
  };
}

function courseDetail(course: Course) {
  return {
    ...courseSummary(course),
    overview: course.overview,
    learningOutcomes: course.learningOutcomes,
    whoShouldJoin: course.whoShouldJoin,
    tools: course.tools,
    modules: course.curriculum.map((module) => ({
      title: module.title,
      lessons: module.lessons.map((lesson) => lesson.title),
    })),
    faq: course.faq,
    feeNote: course.pricing.note ?? null,
  };
}

const COURSE_KEYWORDS: Record<CourseSlug, string[]> = {
  "ai-productivity": ["ai", "chatgpt", "productivity", "office", "automation", "prompt", "documents", "beginner", "student", "teacher", "gemini", "claude"],
  "ai-business": ["business", "company", "team", "staff", "employees", "workflow", "manager", "organisation", "organization", "corporate", "owner"],
  "full-stack-ai-development": ["coding", "programming", "developer", "react", "next", "javascript", "software", "app", "web app", "full stack", "code"],
  "wordpress-woocommerce": ["website", "wordpress", "shop", "store", "ecommerce", "e-commerce", "woocommerce", "blog", "no code"],
  "cloud-devops": ["cloud", "server", "linux", "devops", "hosting", "vps", "deploy", "dns", "network", "aws"],
  "ai-freelancing": ["freelance", "freelancing", "fiverr", "upwork", "earn", "online income", "clients", "remote", "portfolio"],
  "business-english-professional-communication": ["english", "speaking", "communication", "interview", "presentation", "email writing", "ielts", "confidence"],
};

export function recommendCourses(interests: string) {
  const text = interests.toLowerCase();
  const scored = getAllCourses()
    .map((course) => ({
      course,
      score: (COURSE_KEYWORDS[course.slug] ?? []).reduce(
        (total, keyword) => total + (text.includes(keyword) ? 1 : 0),
        0
      ),
    }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  return scored;
}

const FORMAT_TO_PREFERENCE = {
  "one-to-one": "live-online",
  "small-group": "group-online",
  organisation: "office-team",
  campus: "in-center",
} as const;

function findCourseInText(text: string): Course | undefined {
  const lower = text.toLowerCase();
  return getAllCourses().find(
    (course) =>
      lower.includes(course.slug.replace(/-/g, " ")) ||
      lower.includes(course.shortTitle.toLowerCase()) ||
      lower.includes(course.title.toLowerCase())
  ) ?? recommendCourses(text)[0]?.course;
}

export function feeEstimate(course: Course, format: string = "one-to-one", groupSize?: number) {
  const base = course.pricing.startingAmount;
  const common = {
    course: courseSummary(course),
    format,
    policy: FEE_POLICY.description,
    installments: FEE_POLICY.installments,
    counselling: COUNSELLING_WHATSAPP_URL,
  };
  if (!base || format === "organisation") {
    return {
      ...common,
      indicative: null,
      text: `${course.title}: fees for ${format === "organisation" ? "team/organisation training" : "this course"} are quoted after a short needs assessment. ${FEE_POLICY.description}`,
    };
  }
  if (format === "small-group") {
    const size = groupSize && groupSize >= 2 ? groupSize : 4;
    const low = Math.round((base * 0.75) / 500) * 500;
    return {
      ...common,
      groupSize: size,
      indicative: { currency: "PKR", perPersonFrom: low, perPersonUpTo: base },
      text: `${course.title} in a small group of ${size}: indicatively about PKR ${low.toLocaleString("en-PK")}–${base.toLocaleString("en-PK")} per person (groups of 3–6 usually pay up to 25% less per person than 1-to-1). ${FEE_POLICY.short} The final fee is confirmed in a dated written offer.`,
    };
  }
  return {
    ...common,
    indicative: { currency: "PKR", from: base },
    text: `${course.title}, ${format === "campus" ? "campus learning on request" : "1-to-1 live online"}: indicative fee from PKR ${base.toLocaleString("en-PK")}. ${FEE_POLICY.short} The final fee depends on duration and customisation and is confirmed in a dated written offer.`,
  };
}

function deliveryData() {
  return {
    summary: DELIVERY_SUMMARY,
    slogan: { romanUrdu: SLOGAN_ROMAN_URDU, english: SLOGAN_ENGLISH },
    formats: DELIVERY_FORMATS.map(({ id, title, bestFor, description, points }) => ({
      id,
      title,
      bestFor,
      description,
      points,
    })),
    platforms: ["Google Meet (default)", "Zoom or another platform if agreed in the written offer"],
    workspaceAccount: WORKSPACE_PERK,
    counselling: { ...COUNSELLING, whatsapp: COUNSELLING_WHATSAPP_URL },
    admissionSteps: HOW_IT_WORKS,
    fees: FEE_POLICY,
  };
}

function workshopData(now = new Date()) {
  const days = getUpcomingWorkshopDays(now);
  return {
    title: workshop.title,
    venue: `${workshop.venue}, ${workshop.address}`,
    timeZone: workshop.timeZone,
    upcomingDates: days,
    sessions: workshop.sessions.map((session) => ({
      title: session.title,
      time: formatSessionTime(session),
    })),
    registrationUrl: `${SITE}/workshops`,
    cost: "Free; seats subject to confirmation",
  };
}

function policyData() {
  return {
    version: POLICY_VERSION,
    termsUrl: TERMS_URL,
    paymentAndCancellationUrl: REFUND_POLICY_URL,
    coreRule: NO_CHANGE_OF_MIND_CORE,
    whenToPay:
      "Only after Pakish sends a dated written fee offer and the learner accepts it. Submitting an admission form or inquiry is free and is not a purchase.",
    contact: { email: "admin@pakish.org", whatsapp: PAYMENT_CONFIRMATION.whatsappDisplay },
  };
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

/** Infer a skill from free text when no data part names one. */
export function inferSkill(text: string): string {
  const lower = text.toLowerCase();
  if (/\b(apply|enrol|enroll|admission for me|sign me up)\b/.test(lower)) return "admission-inquiry";
  if (/\b(fee|fees|price|cost|how much|pkr|discount)\b/.test(lower)) return "fee-estimate";
  if (/\b(workshop|free class|weekend)\b/.test(lower)) return "workshops";
  if (/\b(refund|terms|policy|cancel|pay|payment)\b/.test(lower)) return "policies";
  if (/\b(online|zoom|meet|group|campus|team training|office|format|workspace|counsel)/.test(lower)) return "delivery-options";
  if (/\b(which course|recommend|suggest|should i|career|interested|want to learn|beginner)\b/.test(lower)) return "course-recommendation";
  return "course-catalog";
}

export async function runSkill(
  skill: string,
  text: string,
  data: Record<string, unknown>,
  context: SkillContext
): Promise<SkillResult> {
  switch (skill) {
    case "course-catalog": {
      const slug = asString(data.courseSlug);
      const course = slug ? getCourseBySlug(slug) : text ? findCourseInText(text) : undefined;
      if (slug && !course) {
        throw new RpcError(RPC_ERRORS.invalidParams.code, `Unknown courseSlug "${slug}".`, {
          validSlugs: getAllCourses().map((c) => c.slug),
        });
      }
      if (course && (slug || /\b(about|detail|cover|syllabus|module)\b/i.test(text))) {
        return {
          skill,
          ok: true,
          course: course.slug,
          text: `${course.title} (${course.duration}, ${course.level}). ${course.summary} ${course.pricing.displayLabel ?? ""}. Details: ${courseUrl(course)}`,
          data: { course: courseDetail(course) },
        };
      }
      const courses = getAllCourses().map(courseSummary);
      return {
        skill,
        ok: true,
        text: `Pakish Institute offers ${courses.length} courses: ${courses.map((c) => c.title).join("; ")}. Fees are indicative. Catalogue: ${SITE}/courses`,
        data: { courses },
      };
    }
    case "course-recommendation": {
      const interests = asString(data.interests) ?? text;
      const matches = recommendCourses(interests ?? "");
      const suggestions = (matches.length ? matches.map((m) => m.course) : [getCourseBySlug("ai-productivity")!]).map(courseSummary);
      return {
        skill,
        ok: true,
        course: suggestions[0]?.slug,
        text: `Suggested: ${suggestions.map((s) => s.title).join(", ")}. This is an automated suggestion; ${COUNSELLING.short} ${COUNSELLING_WHATSAPP_URL}`,
        data: { suggestions, matched: matches.length > 0, humanCounselling: COUNSELLING_WHATSAPP_URL },
      };
    }
    case "fee-estimate": {
      const slug = asString(data.courseSlug);
      const course = slug ? getCourseBySlug(slug) : findCourseInText(text);
      if (!course) {
        throw new RpcError(RPC_ERRORS.invalidParams.code, "Provide a valid courseSlug.", {
          validSlugs: getAllCourses().map((c) => c.slug),
        });
      }
      const groupMatch = text.match(/group of (\d+)|(\d+) (?:people|learners|students|friends)/i);
      const format =
        asString(data.format) ??
        (/group|friends|together/i.test(text) ? "small-group" : /team|office|staff|company/i.test(text) ? "organisation" : "one-to-one");
      const groupSize =
        typeof data.groupSize === "number" ? data.groupSize : groupMatch ? Number(groupMatch[1] ?? groupMatch[2]) : undefined;
      const estimate = feeEstimate(course, format, groupSize);
      return { skill, ok: true, course: course.slug, text: estimate.text, data: estimate };
    }
    case "delivery-options": {
      const delivery = deliveryData();
      return {
        skill,
        ok: true,
        text: `${DELIVERY_SUMMARY} ${WORKSPACE_PERK.description} ${COUNSELLING.short}`,
        data: delivery,
      };
    }
    case "workshops": {
      const info = workshopData();
      return {
        skill,
        ok: true,
        text: `${info.title} at ${info.venue}. Next dates: ${info.upcomingDates.join(", ")}. Sessions: ${info.sessions.map((s) => `${s.title} (${s.time})`).join("; ")}. Register: ${info.registrationUrl}`,
        data: info,
      };
    }
    case "policies": {
      const policy = policyData();
      return {
        skill,
        ok: true,
        text: `${policy.whenToPay} ${policy.coreRule} Terms: ${policy.termsUrl} · Payment & Cancellation: ${policy.paymentAndCancellationUrl} (version ${policy.version}).`,
        data: policy,
      };
    }
    case "admission-inquiry": {
      if (data.consent !== true) {
        throw new RpcError(
          RPC_ERRORS.invalidParams.code,
          "admission-inquiry requires consent=true, confirming the user explicitly asked you to submit their details to Pakish Institute.",
          { required: ["consent", "fullName", "whatsapp", "courseSlug", "format"] }
        );
      }
      const fullName = asString(data.fullName);
      const whatsapp = asString(data.whatsapp);
      const slug = asString(data.courseSlug);
      const format = asString(data.format) ?? "one-to-one";
      const course = slug ? getCourseBySlug(slug) : undefined;
      const preference = FORMAT_TO_PREFERENCE[format as keyof typeof FORMAT_TO_PREFERENCE];
      if (!fullName || fullName.length < 2 || !whatsapp || !/^[\d+\-\s()]{7,30}$/.test(whatsapp) || !course || !preference) {
        throw new RpcError(RPC_ERRORS.invalidParams.code, "Missing or invalid fullName, whatsapp, courseSlug or format.", {
          validSlugs: getAllCourses().map((c) => c.slug),
          validFormats: Object.keys(FORMAT_TO_PREFERENCE),
        });
      }
      if (!context.createInquiry) {
        throw new RpcError(RPC_ERRORS.unsupportedOperation.code, RPC_ERRORS.unsupportedOperation.message);
      }
      const platform = asString(data.platform);
      const result = await context.createInquiry({
        fullName,
        whatsapp,
        email: asString(data.email),
        courseSlug: course.slug,
        trainingPreference: preference,
        groupSize: preference === "group-online" && typeof data.groupSize === "number" ? data.groupSize : undefined,
        platformPreference:
          platform === "google-meet" || platform === "zoom" || platform === "other" || platform === "not-sure"
            ? platform
            : undefined,
        message: asString(data.message)?.slice(0, 1500),
        agentName: context.agentName,
      });
      return {
        skill,
        ok: true,
        course: course.slug,
        requestId: result.requestId,
        text: `Admission inquiry ${result.requestId} received for ${result.courseTitle}. This is not a purchase. Pakish staff will contact the learner on WhatsApp for free counselling and send a dated written fee offer before any payment.`,
        data: {
          requestId: result.requestId,
          courseTitle: result.courseTitle,
          status: "received",
          nextSteps: HOW_IT_WORKS,
          whatsapp: PAYMENT_CONFIRMATION.whatsappDisplay,
        },
      };
    }
    default:
      throw new RpcError(RPC_ERRORS.invalidParams.code, `Unknown skill "${skill}".`, {
        skills: AGENT_SKILLS.map((s) => s.id),
      });
  }
}

// ---------------------------------------------------------------------------
// JSON-RPC dispatcher
// ---------------------------------------------------------------------------

/** Small in-memory store so tasks/get works for recently created tasks. */
const TASKS = new Map<string, Record<string, unknown>>();
const MAX_TASKS = 500;

function rememberTask(task: Record<string, unknown>) {
  TASKS.set(task.id as string, task);
  if (TASKS.size > MAX_TASKS) {
    const oldest = TASKS.keys().next().value;
    if (oldest) TASKS.delete(oldest);
  }
}

export interface DispatchOutcome {
  result?: unknown;
  error?: { code: number; message: string; data?: unknown };
  skill?: string;
  ok: boolean;
  course?: string;
  requestId?: string;
}

function extractMessage(params: unknown): A2AMessage {
  const message = (params as { message?: A2AMessage } | undefined)?.message;
  if (!message || !Array.isArray(message.parts) || message.parts.length === 0) {
    throw new RpcError(RPC_ERRORS.invalidParams.code, "params.message with at least one part is required.");
  }
  return message;
}

export async function dispatchRpc(request: JsonRpcRequest, context: SkillContext): Promise<DispatchOutcome> {
  try {
    switch (request.method) {
      case "message/send": {
        const message = extractMessage(request.params);
        const text = message.parts
          .filter((part): part is { kind: "text"; text: string } => part.kind === "text")
          .map((part) => part.text)
          .join("\n")
          .slice(0, 4000);
        const data = message.parts
          .filter((part): part is { kind: "data"; data: Record<string, unknown> } => part.kind === "data")
          .reduce<Record<string, unknown>>((merged, part) => ({ ...merged, ...part.data }), {});
        const skill = asString(data.skill) ?? asString(message.metadata?.skill) ?? inferSkill(text);
        const outcome = await runSkill(skill, text, data, context);
        const contextId = message.contextId ?? randomUUID();
        const parts: Part[] = [
          { kind: "text", text: outcome.text },
          { kind: "data", data: outcome.data },
        ];

        if (skill === "admission-inquiry") {
          const task = {
            kind: "task",
            id: randomUUID(),
            contextId,
            status: { state: "completed", timestamp: new Date().toISOString() },
            artifacts: [{ artifactId: randomUUID(), name: "admission-inquiry", parts }],
            history: [message],
            metadata: { skill },
          };
          rememberTask(task);
          return { result: task, skill, ok: true, course: outcome.course, requestId: outcome.requestId };
        }

        return {
          result: {
            kind: "message",
            role: "agent",
            messageId: randomUUID(),
            contextId,
            parts,
            metadata: { skill },
          },
          skill,
          ok: true,
          course: outcome.course,
        };
      }
      case "tasks/get": {
        const id = asString((request.params as { id?: string } | undefined)?.id);
        const task = id ? TASKS.get(id) : undefined;
        if (!task) throw new RpcError(RPC_ERRORS.taskNotFound.code, RPC_ERRORS.taskNotFound.message);
        return { result: task, ok: true };
      }
      case "tasks/cancel": {
        const id = asString((request.params as { id?: string } | undefined)?.id);
        if (!id || !TASKS.has(id)) throw new RpcError(RPC_ERRORS.taskNotFound.code, RPC_ERRORS.taskNotFound.message);
        throw new RpcError(RPC_ERRORS.taskNotCancelable.code, RPC_ERRORS.taskNotCancelable.message);
      }
      case "message/stream":
      case "tasks/resubscribe":
        throw new RpcError(RPC_ERRORS.unsupportedOperation.code, "Streaming is not supported; use message/send.");
      case "tasks/pushNotificationConfig/set":
      case "tasks/pushNotificationConfig/get":
      case "tasks/pushNotificationConfig/list":
      case "tasks/pushNotificationConfig/delete":
        throw new RpcError(RPC_ERRORS.pushNotSupported.code, RPC_ERRORS.pushNotSupported.message);
      case "agent/getAuthenticatedExtendedCard":
        throw new RpcError(RPC_ERRORS.unsupportedOperation.code, "No authenticated extended card.");
      default:
        throw new RpcError(RPC_ERRORS.methodNotFound.code, RPC_ERRORS.methodNotFound.message);
    }
  } catch (error) {
    if (error instanceof RpcError) {
      return { error: { code: error.code, message: error.message, data: error.data }, ok: false };
    }
    console.error("[a2a:dispatch]", error);
    return { error: RPC_ERRORS.internal, ok: false };
  }
}
