import Link from "next/link";
import { EVAL_RUNS } from "@/lib/mock-data";

export default function RunsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Eval Runs
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          Historical evaluation log across prompt versions and target models.
        </p>
      </header>

      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-bg text-xs font-medium text-text-muted">
              <th className="px-4 py-2.5">Run ID</th>
              <th className="px-4 py-2.5">Prompt Name</th>
              <th className="px-4 py-2.5">Model</th>
              <th className="px-4 py-2.5">Latency</th>
              <th className="px-4 py-2.5">Status</th>
              <th className="px-4 py-2.5">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {EVAL_RUNS.map((run) => (
              <tr key={run.id} className="hover:bg-zinc-50/70">
                <td className="px-4 py-3 font-mono text-xs text-text-muted">
                  {run.id}
                </td>
                <td className="px-4 py-3 font-medium text-text-primary">
                  <Link
                    href={`/prompts/${run.promptId}`}
                    className="hover:text-accent hover:underline"
                  >
                    {run.promptName}
                  </Link>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-text-muted">
                  {run.model}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-text-primary">
                  {run.latencyMs} ms
                </td>
                <td className="px-4 py-3">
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
                <td className="px-4 py-3 font-mono text-xs text-text-muted">
                  {run.timestamp}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
