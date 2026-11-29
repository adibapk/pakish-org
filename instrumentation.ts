export async function register() {
  // Weekly AI-agent report scheduler (Node.js server only; skipped during build).
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NEXT_PHASE !== "phase-production-build") {
    const { startWeeklyAgentReportScheduler } = await import("./lib/agents/report");
    startWeeklyAgentReportScheduler();
  }
}
