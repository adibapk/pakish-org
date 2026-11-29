import { NextResponse } from "next/server";
import type { NextFetchEvent, NextRequest } from "next/server";
import { recordAgentEvent, hashVisitor } from "@/lib/agents/analytics";
import { classifyUserAgent, isAgentFacingPath } from "@/lib/agents/detect";

/**
 * Logs AI agent / crawler visits for the weekly agent report.
 * Never blocks, redirects or alters a response.
 */
export function proxy(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;
  const userAgent = request.headers.get("user-agent");
  const known = classifyUserAgent(userAgent);
  const agentFacing = isAgentFacingPath(pathname);

  if (known || agentFacing) {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    event.waitUntil(
      recordAgentEvent({
        kind: agentFacing ? "discovery" : "page",
        path: pathname.slice(0, 200),
        agent: known?.name ?? "Browser or unknown client",
        operator: known?.operator ?? "Unknown",
        category: known?.category ?? "unknown",
        visitor: hashVisitor(ip, userAgent),
      })
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/|api/|admin|og/|images/|favicon|icon|apple-touch|.*\.(?:png|jpg|jpeg|gif|svg|webp|avif|ico|css|js|map|woff2?|ttf)$).*)",
  ],
};
