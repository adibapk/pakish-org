// Legacy A2A discovery path (pre-0.3 clients). Same card as agent-card.json.
import { NextResponse } from "next/server";
import { buildAgentCard } from "@/lib/agents/a2a";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(buildAgentCard(), {
    headers: { "Cache-Control": "public, max-age=3600", "Access-Control-Allow-Origin": "*" },
  });
}
