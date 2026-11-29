import { after, NextResponse } from "next/server";
import {
  buildAgentCard,
  dispatchRpc,
  RPC_ERRORS,
  RpcError,
  type InquiryInput,
  type JsonRpcRequest,
} from "@/lib/agents/a2a";
import { clientIp, identifyAgent, logAgentRequest } from "@/lib/agents/request";
import { notifyAdminOfAdmission } from "@/lib/admission/notify";
import { checkRateLimit } from "@/lib/admission/rate-limit";
import { createAdmissionLead } from "@/lib/admission/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Agent-Name, A2A-Agent-Name",
};

function rpcError(id: JsonRpcRequest["id"], error: { code: number; message: string; data?: unknown }, status = 200) {
  return NextResponse.json({ jsonrpc: "2.0", id: id ?? null, error }, { status, headers: CORS });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

/** GET returns the agent card so humans and agents can discover the endpoint. */
export function GET() {
  return NextResponse.json(buildAgentCard(), { headers: CORS });
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limit = checkRateLimit(`a2a:${ip}`, 60, 10 * 60 * 1000);
  if (!limit.allowed) {
    return rpcError(null, { code: -32000, message: "Rate limit exceeded. Retry later." }, 429);
  }

  let body: JsonRpcRequest;
  try {
    body = (await request.json()) as JsonRpcRequest;
  } catch {
    return rpcError(null, RPC_ERRORS.parse);
  }
  if (!body || body.jsonrpc !== "2.0" || typeof body.method !== "string") {
    return rpcError(body?.id, RPC_ERRORS.invalidRequest);
  }

  const agent = identifyAgent(request);
  const outcome = await dispatchRpc(body, {
    agentName: agent.name,
    createInquiry: async (input: InquiryInput) => {
      const inquiryLimit = checkRateLimit(`a2a-inquiry:${ip}`, 5, 60 * 60 * 1000);
      if (!inquiryLimit.allowed) {
        throw new RpcError(-32000, "Too many admission inquiries from this client. Ask the user to apply at https://pakish.org/admission.");
      }
      const lead = await createAdmissionLead(
        {
          fullName: input.fullName,
          whatsapp: input.whatsapp,
          email: input.email,
          courseSlug: input.courseSlug,
          trainingPreference: input.trainingPreference,
          groupSize: input.groupSize,
          platformPreference: input.platformPreference,
          wantsCounselling: true,
          message: [`[Submitted by AI agent: ${input.agentName}]`, input.message].filter(Boolean).join("\n"),
        },
        { ip, userAgent: request.headers.get("user-agent"), sourcePath: "/api/a2a" }
      );
      after(async () => {
        try {
          await notifyAdminOfAdmission(lead);
        } catch (error) {
          console.error("[a2a:notify]", error);
        }
      });
      return { requestId: lead.id, courseTitle: lead.courseTitle };
    },
  });

  after(() =>
    logAgentRequest(request, {
      kind: "a2a",
      method: body.method,
      skill: outcome.skill,
      ok: outcome.ok,
      course: outcome.course,
      requestId: outcome.requestId,
    })
  );

  if (outcome.error) return rpcError(body.id, outcome.error);
  return NextResponse.json({ jsonrpc: "2.0", id: body.id ?? null, result: outcome.result }, { headers: CORS });
}
