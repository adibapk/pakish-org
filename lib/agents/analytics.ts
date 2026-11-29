/**
 * Agent analytics — append-only JSONL under .data/agent-analytics (persistent
 * Docker volume in production). Node.js runtime only.
 * Privacy: no message text, names, phone numbers or raw IPs are stored.
 */

import { createHash } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import type { AgentCategory } from "./detect";

export const AGENT_DATA_DIR = path.join(process.cwd(), ".data", "agent-analytics");
export const AGENT_REPORTS_DIR = path.join(AGENT_DATA_DIR, "reports");

export type AgentEventKind =
  | "page" // AI crawler/assistant fetched a normal page
  | "discovery" // llms.txt, agent card, catalog, .md
  | "a2a"; // JSON-RPC call to /api/a2a

export interface AgentEvent {
  ts: string;
  kind: AgentEventKind;
  path: string;
  agent: string;
  operator: string;
  category: AgentCategory | "unknown";
  /** Salted hash of IP + UA — lets us count distinct visitors, not identify them. */
  visitor: string;
  method?: string;
  skill?: string;
  ok?: boolean;
  /** Course slug for inquiries/recommendations, never personal data. */
  course?: string;
  /** Admission request ID created through A2A, for staff cross-reference. */
  requestId?: string;
}

function monthFile(date: Date): string {
  const month = date.toISOString().slice(0, 7);
  return path.join(AGENT_DATA_DIR, `events-${month}.jsonl`);
}

export function hashVisitor(ip: string | null | undefined, userAgent: string | null | undefined): string {
  const salt = process.env.ADMIN_SECRET || "pakish-agent-analytics";
  return createHash("sha256")
    .update(`${salt}|${ip ?? ""}|${userAgent ?? ""}`)
    .digest("hex")
    .slice(0, 16);
}

export async function recordAgentEvent(event: Omit<AgentEvent, "ts"> & { ts?: string }): Promise<void> {
  const full: AgentEvent = { ts: event.ts ?? new Date().toISOString(), ...event } as AgentEvent;
  try {
    await fs.mkdir(AGENT_DATA_DIR, { recursive: true });
    await fs.appendFile(monthFile(new Date(full.ts)), `${JSON.stringify(full)}\n`, "utf8");
  } catch (error) {
    console.error("[agent-analytics:record]", error);
  }
}

export async function readAgentEvents(from: Date, to: Date): Promise<AgentEvent[]> {
  const months = new Set<string>();
  const cursor = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), 1));
  while (cursor <= to) {
    months.add(cursor.toISOString().slice(0, 7));
    cursor.setUTCMonth(cursor.getUTCMonth() + 1);
  }
  const events: AgentEvent[] = [];
  for (const month of months) {
    let raw: string;
    try {
      raw = await fs.readFile(path.join(AGENT_DATA_DIR, `events-${month}.jsonl`), "utf8");
    } catch {
      continue;
    }
    for (const line of raw.split("\n")) {
      if (!line.trim()) continue;
      try {
        const event = JSON.parse(line) as AgentEvent;
        const at = new Date(event.ts);
        if (at >= from && at < to) events.push(event);
      } catch {
        // skip corrupt line
      }
    }
  }
  return events;
}

export interface CountRow {
  key: string;
  count: number;
}

export interface AgentReport {
  from: string;
  to: string;
  totalEvents: number;
  distinctVisitors: number;
  agents: CountRow[];
  operators: CountRow[];
  categories: CountRow[];
  topPaths: CountRow[];
  a2aCalls: number;
  a2aSkills: CountRow[];
  inquiries: { total: number; ok: number; courses: CountRow[]; requestIds: string[] };
  recommendations: CountRow[];
}

function countBy<T>(items: T[], key: (item: T) => string | undefined, limit = 15): CountRow[] {
  const map = new Map<string, number>();
  for (const item of items) {
    const value = key(item);
    if (!value) continue;
    map.set(value, (map.get(value) ?? 0) + 1);
  }
  return [...map.entries()]
    .map(([k, count]) => ({ key: k, count }))
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key))
    .slice(0, limit);
}

export function summarizeAgentEvents(events: AgentEvent[], from: Date, to: Date): AgentReport {
  const a2a = events.filter((event) => event.kind === "a2a");
  const inquiries = a2a.filter((event) => event.skill === "admission-inquiry");
  return {
    from: from.toISOString(),
    to: to.toISOString(),
    totalEvents: events.length,
    distinctVisitors: new Set(events.map((event) => event.visitor)).size,
    agents: countBy(events, (event) => event.agent),
    operators: countBy(events, (event) => event.operator),
    categories: countBy(events, (event) => event.category),
    topPaths: countBy(events, (event) => event.path, 12),
    a2aCalls: a2a.length,
    a2aSkills: countBy(a2a, (event) => event.skill),
    inquiries: {
      total: inquiries.length,
      ok: inquiries.filter((event) => event.ok).length,
      courses: countBy(inquiries.filter((event) => event.ok), (event) => event.course),
      requestIds: inquiries.filter((event) => event.requestId).map((event) => event.requestId!) ,
    },
    recommendations: countBy(
      a2a.filter((event) => event.skill === "course-recommendation" || event.skill === "fee-estimate"),
      (event) => event.course
    ),
  };
}

export async function buildAgentReport(from: Date, to: Date): Promise<AgentReport> {
  return summarizeAgentEvents(await readAgentEvents(from, to), from, to);
}
