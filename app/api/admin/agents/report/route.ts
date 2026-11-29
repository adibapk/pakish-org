import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin/auth";
import { sendWeeklyAgentReport } from "@/lib/agents/report";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Admin-only: send the weekly agent report now (for testing or a missed week). */
export async function POST() {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await sendWeeklyAgentReport(new Date(), { force: true });
  return NextResponse.json(result);
}
