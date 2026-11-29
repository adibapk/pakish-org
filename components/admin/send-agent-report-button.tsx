"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

export function SendAgentReportButton() {
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function send() {
    setBusy(true);
    setStatus(null);
    try {
      const response = await fetch("/api/admin/agents/report", { method: "POST" });
      const data = (await response.json()) as { sent?: boolean; error?: string; weekKey?: string };
      setStatus(data.sent ? `Report ${data.weekKey} sent.` : `Not sent: ${data.error ?? "unknown error"}`);
    } catch {
      setStatus("Could not reach the server.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <Button onClick={send} disabled={busy}>
        {busy ? "Sending…" : "Email weekly report now"}
      </Button>
      {status && <p className="text-sm text-muted-foreground">{status}</p>}
    </div>
  );
}
