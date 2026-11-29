import { classifyUserAgent } from "./detect";
import { hashVisitor, recordAgentEvent, type AgentEvent } from "./analytics";

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

/** Identify the calling agent: explicit header, then User-Agent signature. */
export function identifyAgent(request: Request) {
  const userAgent = request.headers.get("user-agent");
  const declared = request.headers.get("x-agent-name") || request.headers.get("a2a-agent-name");
  const known = classifyUserAgent(userAgent);
  return {
    name: (declared?.slice(0, 60) || known?.name || "Unidentified client").trim(),
    operator: known?.operator ?? "Unknown",
    category: declared ? ("a2a-client" as const) : known?.category ?? ("unknown" as const),
    visitor: hashVisitor(clientIp(request), userAgent),
  };
}

export async function logAgentRequest(
  request: Request,
  extra: Partial<AgentEvent> & { kind: AgentEvent["kind"] }
) {
  const agent = identifyAgent(request);
  await recordAgentEvent({
    path: new URL(request.url).pathname,
    agent: agent.name,
    operator: agent.operator,
    category: agent.category,
    visitor: agent.visitor,
    ...extra,
  });
}
