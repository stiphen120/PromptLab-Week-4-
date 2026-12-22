import Link from "next/link";
import { EVAL_RUNS, PROMPTS } from "@/lib/mock-data";

export default function DashboardPage() {
  const totalPrompts = PROMPTS.length;
  const avgLatency = Math.round(
    EVAL_RUNS.reduce((sum, run) => sum + run.latencyMs, 0) / EVAL_RUNS.length
  );
  const passCount = EVAL_RUNS.filter((run) => run.status === "Pass").length;
  const passRate = Math.round((passCount / EVAL_RUNS.length) * 100);
  const recentRuns = EVAL_RUNS.slice(0, 4);

  const metrics = [
    { label: "Total Prompts", value: String(totalPrompts), note: "Active templates" },
    { label: "Avg Latency", value: `${avgLatency} ms`, note: "Last 6 eval runs" },
    { label: "Pass Rate", value: `${passRate}%`, note: `${passCount}/${EVAL_RUNS.length} passed` },
    { label: "Active Endpoint", value: "Configured", note: "Mock / health ready" },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Workspace overview for prompt templates, evaluations, and endpoint health.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/prompts"
            className="inline-flex items-center rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:bg-zinc-50"
          >
            Browse Prompts
          </Link>
          <Link
            href="/health"
            className="inline-flex items-center rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            Check Health
          </Link>
        </div>
      </header>

      <section aria-label="Workspace metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg border border-border bg-surface p-4"
          >
            <p className="text-xs font-medium text-text-muted">{metric.label}</p>
            <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text-primary">
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-text-muted">{metric.note}</p>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-text-primary">
            Recent Eval Runs
          </h2>
          <Link
            href="/runs"
            className="text-xs font-medium text-accent hover:underline"
          >
            View all runs
          </Link>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-bg text-xs font-medium text-text-muted">
                <th className="px-4 py-2.5">Run ID</th>
                <th className="px-4 py-2.5">Prompt</th>
                <th className="px-4 py-2.5">Model</th>
                <th className="px-4 py-2.5">Latency</th>
                <th className="px-4 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentRuns.map((run) => (
                <tr key={run.id} className="hover:bg-zinc-50/70">
                  <td className="px-4 py-2.5 font-mono text-xs text-text-muted">
                    {run.id}
                  </td>
                  <td className="px-4 py-2.5 font-medium text-text-primary">
                    <Link
                      href={`/prompts/${run.promptId}`}
                      className="hover:text-accent hover:underline"
                    >
                      {run.promptName}
                    </Link>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs text-text-muted">
                    {run.model}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs text-text-primary">
                    {run.latencyMs} ms
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-xs font-medium ${
                        run.status === "Pass"
                          ? "bg-emerald-50 text-status-ok"
                          : "bg-rose-50 text-status-warn"
                      }`}
                    >
                      {run.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
