/**
 * Weekly AI-agent report: compiled every Sunday morning (Asia/Karachi),
 * emailed via Resend and archived under .data/agent-analytics/reports.
 * Node.js runtime only.
 */

import { promises as fs } from "fs";
import path from "path";
import { AGENT_REPORTS_DIR, buildAgentReport, type AgentReport, type CountRow } from "./analytics";

const KARACHI_OFFSET_MS = 5 * 60 * 60 * 1000; // UTC+5, no DST

/** ISO week key, e.g. 2026-W48, computed in Karachi time. */
export function isoWeekKey(date: Date): string {
  const local = new Date(date.getTime() + KARACHI_OFFSET_MS);
  const day = local.getUTCDay() || 7;
  const thursday = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() + 4 - day));
  const yearStart = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((thursday.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${thursday.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

/** True on Sunday from 09:00 Karachi time. */
export function isReportWindow(now: Date): boolean {
  const local = new Date(now.getTime() + KARACHI_OFFSET_MS);
  return local.getUTCDay() === 0 && local.getUTCHours() >= 9;
}

/** Start of the current month in Karachi time, as a UTC Date. */
export function karachiMonthStart(now: Date): Date {
  const local = new Date(now.getTime() + KARACHI_OFFSET_MS);
  return new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), 1) - KARACHI_OFFSET_MS);
}

function rows(list: CountRow[], empty = "None yet"): string {
  if (!list.length) return `<p style="color:#666">${empty}</p>`;
  return `<table cellpadding="6" style="border-collapse:collapse;font-size:14px">${list
    .map((row) => `<tr><td style="border-bottom:1px solid #eee">${escapeHtml(row.key)}</td><td style="border-bottom:1px solid #eee;text-align:right"><strong>${row.count}</strong></td></tr>`)
    .join("")}</table>`;
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function section(title: string, report: AgentReport) {
  return `
  <h2 style="margin-top:28px">${title}</h2>
  <p>${new Date(report.from).toUTCString()} → ${new Date(report.to).toUTCString()}</p>
  <ul>
    <li><strong>${report.totalEvents}</strong> agent requests from <strong>${report.distinctVisitors}</strong> distinct agents/clients</li>
    <li><strong>${report.a2aCalls}</strong> A2A calls to the Pakish agent</li>
    <li><strong>${report.inquiries.ok}</strong> admission inquiries submitted by agents (${report.inquiries.total} attempts)</li>
  </ul>
  <h3>Which agents came</h3>${rows(report.agents)}
  <h3>Companies behind them</h3>${rows(report.operators)}
  <h3>What they asked (A2A skills)</h3>${rows(report.a2aSkills)}
  <h3>Courses in agent inquiries</h3>${rows(report.inquiries.courses)}
  <h3>Courses recommended / priced for agents</h3>${rows(report.recommendations)}
  <h3>Most-read pages by agents</h3>${rows(report.topPaths)}
  ${report.inquiries.requestIds.length ? `<p>Inquiry IDs (see /admin/leads): ${report.inquiries.requestIds.map(escapeHtml).join(", ")}</p>` : ""}`;
}

export function renderReportHtml(week: AgentReport, month: AgentReport, weekKey: string) {
  return `<div style="font-family:Arial,sans-serif;max-width:720px;color:#111">
  <h1>Pakish Institute — weekly AI agent report (${weekKey})</h1>
  <p>Assalamualaikum. This report shows AI agents, AI search crawlers and A2A clients that visited pakish.org. Counts are requests logged by the website; one agent may make many requests.</p>
  ${section("This week (last 7 days)", week)}
  ${section("This month so far", month)}
  <p style="margin-top:28px;color:#666;font-size:12px">Live view: https://pakish.org/admin/agents · No personal data is logged except the inquiry IDs above, which match normal admission leads.</p>
</div>`;
}

export function renderReportText(week: AgentReport, month: AgentReport, weekKey: string) {
  const line = (r: AgentReport, label: string) =>
    `${label}: ${r.totalEvents} agent requests, ${r.distinctVisitors} distinct clients, ${r.a2aCalls} A2A calls, ${r.inquiries.ok} inquiries.\n  Agents: ${r.agents.map((a) => `${a.key} (${a.count})`).join(", ") || "none"}\n  Skills: ${r.a2aSkills.map((a) => `${a.key} (${a.count})`).join(", ") || "none"}`;
  return `Pakish Institute — weekly AI agent report (${weekKey})\n\n${line(week, "This week")}\n\n${line(month, "This month")}\n\nLive view: https://pakish.org/admin/agents`;
}

export async function compileWeeklyReport(now = new Date()) {
  const weekFrom = new Date(now.getTime() - 7 * 86400000);
  const week = await buildAgentReport(weekFrom, now);
  const month = await buildAgentReport(karachiMonthStart(now), now);
  return { week, month, weekKey: isoWeekKey(now) };
}

function reportPath(weekKey: string) {
  return path.join(AGENT_REPORTS_DIR, `${weekKey}.json`);
}

export async function weeklyReportAlreadySent(weekKey: string): Promise<boolean> {
  try {
    const saved = JSON.parse(await fs.readFile(reportPath(weekKey), "utf8")) as { sent?: boolean };
    return Boolean(saved.sent);
  } catch {
    return false;
  }
}

/** Owner decision (2026-11-30): weekly agent reports go to the admin inbox. */
export const AGENT_REPORT_DEFAULT_TO = "admin@pakish.org";

export async function sendWeeklyAgentReport(now = new Date(), options?: { force?: boolean }) {
  const { week, month, weekKey } = await compileWeeklyReport(now);
  if (!options?.force && (await weeklyReportAlreadySent(weekKey))) {
    return { sent: false, reason: "already-sent", weekKey };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.AGENT_REPORT_TO?.trim() || AGENT_REPORT_DEFAULT_TO;
  const from = process.env.RESEND_FROM_EMAIL?.trim() || "Pakish Institute <onboarding@resend.dev>";

  let sent = false;
  let error: string | undefined;
  if (apiKey) {
    try {
      const { Resend } = await import("resend");
      const result = await new Resend(apiKey).emails.send({
        from,
        to: to.split(",").map((address) => address.trim()).filter(Boolean),
        subject: `Weekly AI agent report ${weekKey}: ${week.totalEvents} agent requests, ${week.inquiries.ok} inquiries`,
        html: renderReportHtml(week, month, weekKey),
        text: renderReportText(week, month, weekKey),
      });
      sent = !result.error;
      error = result.error?.message;
    } catch (caught) {
      error = caught instanceof Error ? caught.message : String(caught);
    }
  } else {
    error = "RESEND_API_KEY not configured";
    console.log("[agent-report:log-only]", renderReportText(week, month, weekKey));
  }

  await fs.mkdir(AGENT_REPORTS_DIR, { recursive: true });
  await fs.writeFile(
    reportPath(weekKey),
    JSON.stringify({ weekKey, generatedAt: now.toISOString(), sent, to: sent ? to : undefined, error, week, month }, null, 2),
    "utf8"
  );
  return { sent, error, weekKey };
}

let schedulerStarted = false;

/** Hourly check; sends at most one report per ISO week, on Sunday from 09:00 PKT. */
export function startWeeklyAgentReportScheduler() {
  if (schedulerStarted || process.env.AGENT_REPORT_DISABLED === "1") return;
  schedulerStarted = true;
  const tick = async () => {
    try {
      const now = new Date();
      if (!isReportWindow(now)) return;
      if (await weeklyReportAlreadySent(isoWeekKey(now))) return;
      const result = await sendWeeklyAgentReport(now);
      console.log("[agent-report]", result);
    } catch (error) {
      console.error("[agent-report:tick]", error);
    }
  };
  setTimeout(tick, 60_000);
  setInterval(tick, 60 * 60 * 1000).unref?.();
}
