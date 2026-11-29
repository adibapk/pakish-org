import { requireAdminSession } from "@/lib/admin/auth";
import { buildAgentReport, type AgentReport, type CountRow } from "@/lib/agents/analytics";
import { karachiMonthStart } from "@/lib/agents/report";
import { SendAgentReportButton } from "@/components/admin/send-agent-report-button";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata = {
  title: { absolute: "AI Agent Analytics | Pakish Admin" },
  robots: { index: false, follow: false },
};

function Table({ title, rows }: { title: string; rows: CountRow[] }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <h3 className="mb-2 font-semibold">{title}</h3>
      {rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">None yet</p>
      ) : (
        <table className="w-full text-sm">
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-b border-border last:border-0">
                <td className="py-1.5 pr-2 break-all">{row.key}</td>
                <td className="py-1.5 text-right font-semibold">{row.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function ReportBlock({ title, report }: { title: string; report: AgentReport }) {
  const stats = [
    ["Agent requests", report.totalEvents],
    ["Distinct agents/clients", report.distinctVisitors],
    ["A2A calls", report.a2aCalls],
    ["Agent inquiries", report.inquiries.ok],
  ] as const;
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Table title="Agents" rows={report.agents} />
        <Table title="Operators" rows={report.operators} />
        <Table title="A2A skills asked" rows={report.a2aSkills} />
        <Table title="Courses in inquiries" rows={report.inquiries.courses} />
        <Table title="Courses recommended / priced" rows={report.recommendations} />
        <Table title="Top paths" rows={report.topPaths} />
      </div>
    </section>
  );
}

export default async function AdminAgentsPage() {
  if (!(await requireAdminSession())) {
    redirect("/admin/login");
  }
  const now = new Date();
  const [week, month] = await Promise.all([
    buildAgentReport(new Date(now.getTime() - 7 * 86400000), now),
    buildAgentReport(karachiMonthStart(now), now),
  ]);

  return (
    <main className="container space-y-10 py-12">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">AI agent analytics</h1>
          <p className="text-muted-foreground">
            AI crawlers, assistants and A2A clients on pakish.org. Weekly email: Sundays 09:00 PKT.
          </p>
        </div>
        <SendAgentReportButton />
      </header>
      <ReportBlock title="Last 7 days" report={week} />
      <ReportBlock title="This month" report={month} />
    </main>
  );
}
