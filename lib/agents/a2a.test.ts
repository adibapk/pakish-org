import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildAgentCard, dispatchRpc, feeEstimate, inferSkill, recommendCourses } from "./a2a";
import { classifyUserAgent } from "./detect";
import { summarizeAgentEvents } from "./analytics";
import { isoWeekKey, isReportWindow } from "./report";
import { getMarkdownDoc } from "./markdown";
import { getCourseBySlug } from "@/lib/courses";

const send = (parts: unknown[]) =>
  dispatchRpc(
    { jsonrpc: "2.0", id: 1, method: "message/send", params: { message: { kind: "message", role: "user", messageId: "m1", parts } } },
    { agentName: "test" }
  );

describe("A2A agent card", () => {
  it("follows A2A v0.3 required fields", () => {
    const card = buildAgentCard();
    assert.equal(card.protocolVersion, "0.3.0");
    assert.equal(card.url, "https://pakish.org/api/a2a");
    assert.equal(card.preferredTransport, "JSONRPC");
    assert.ok(card.skills.length >= 7);
    for (const skill of card.skills) {
      assert.ok(skill.id && skill.name && skill.description && skill.tags.length);
    }
  });
});

describe("A2A dispatch", () => {
  it("lists courses for a plain question", async () => {
    const outcome = await send([{ kind: "text", text: "List all courses" }]);
    assert.equal(outcome.ok, true);
    assert.equal(outcome.skill, "course-catalog");
  });

  it("estimates a small-group fee below the 1-to-1 starting fee", async () => {
    const course = getCourseBySlug("wordpress-woocommerce")!;
    const estimate = feeEstimate(course, "small-group", 4);
    const indicative = estimate.indicative as { perPersonFrom: number; perPersonUpTo: number };
    assert.ok(indicative.perPersonFrom < indicative.perPersonUpTo);
    assert.equal(indicative.perPersonUpTo, course.pricing.startingAmount);
  });

  it("refuses an admission inquiry without consent", async () => {
    const outcome = await send([{ kind: "data", data: { skill: "admission-inquiry", fullName: "A B", whatsapp: "03001234567", courseSlug: "ai-productivity", format: "one-to-one" } }]);
    assert.equal(outcome.ok, false);
    assert.equal(outcome.error?.code, -32602);
  });

  it("returns a completed task for a consented inquiry", async () => {
    const outcome = await dispatchRpc(
      {
        jsonrpc: "2.0",
        id: 2,
        method: "message/send",
        params: {
          message: {
            kind: "message",
            role: "user",
            messageId: "m2",
            parts: [{ kind: "data", data: { skill: "admission-inquiry", consent: true, fullName: "Ayesha Khan", whatsapp: "0300 1234567", courseSlug: "ai-productivity", format: "small-group", groupSize: 4 } }],
          },
        },
      },
      { agentName: "test", createInquiry: async () => ({ requestId: "adm_test", courseTitle: "AI Productivity & Automation" }) }
    );
    assert.equal(outcome.ok, true);
    assert.equal((outcome.result as { kind: string }).kind, "task");
    assert.equal(outcome.requestId, "adm_test");
  });

  it("rejects unknown methods with -32601", async () => {
    const outcome = await dispatchRpc({ jsonrpc: "2.0", id: 3, method: "nope" }, { agentName: "test" });
    assert.equal(outcome.error?.code, -32601);
  });

  it("infers skills and recommends courses from interests", () => {
    assert.equal(inferSkill("How much is the fee?"), "fee-estimate");
    assert.equal(recommendCourses("I want to start freelancing on Fiverr")[0].course.slug, "ai-freelancing");
  });
});

describe("agent analytics and report", () => {
  it("classifies major AI agents", () => {
    assert.equal(classifyUserAgent("Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)")?.name, "GPTBot");
    assert.equal(classifyUserAgent("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0)")?.operator, "Anthropic");
    assert.equal(classifyUserAgent("Mozilla/5.0 (Windows NT 10.0) Chrome/130 Safari/537.36"), null);
  });

  it("summarises inquiries and skills", () => {
    const base = { path: "/api/a2a", operator: "OpenAI", category: "ai-assistant" as const, visitor: "v1" };
    const report = summarizeAgentEvents(
      [
        { ts: "2026-11-29T10:00:00Z", kind: "a2a", agent: "ChatGPT-User", skill: "admission-inquiry", ok: true, course: "ai-productivity", requestId: "adm_1", ...base },
        { ts: "2026-11-29T10:01:00Z", kind: "a2a", agent: "ChatGPT-User", skill: "fee-estimate", ok: true, course: "cloud-devops", ...base },
      ],
      new Date("2026-11-23T00:00:00Z"),
      new Date("2026-11-30T00:00:00Z")
    );
    assert.equal(report.a2aCalls, 2);
    assert.equal(report.inquiries.ok, 1);
    assert.deepEqual(report.inquiries.requestIds, ["adm_1"]);
    assert.equal(report.distinctVisitors, 1);
  });

  it("sends on Sunday from 09:00 Karachi time only", () => {
    assert.equal(isReportWindow(new Date("2026-11-29T04:00:00Z")), true); // Sun 09:00 PKT
    assert.equal(isReportWindow(new Date("2026-11-29T03:59:00Z")), false); // Sun 08:59 PKT
    assert.equal(isReportWindow(new Date("2026-11-28T10:00:00Z")), false); // Saturday
    assert.match(isoWeekKey(new Date("2026-11-29T04:00:00Z")), /^2026-W\d{2}$/);
  });
});

describe("markdown twins", () => {
  it("renders course and map documents with canonicals", () => {
    const doc = getMarkdownDoc(["courses", "ai-productivity"]);
    assert.ok(doc?.body.startsWith("---"));
    assert.equal(doc?.canonical, "https://pakish.org/courses/ai-productivity");
    assert.match(getMarkdownDoc(["sitemap"])!.body, /courses\/ai-productivity\.md/);
    assert.equal(getMarkdownDoc(["nope"]), null);
  });
});
