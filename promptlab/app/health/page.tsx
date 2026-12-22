export const dynamic = "force-dynamic";

interface HealthProbeResult {
  isOperational: boolean;
  statusCode: number | null;
  latencyMs: number;
  serverTimestamp: string;
  payloadSnippet: string;
}

async function runHealthProbe(targetUrl: string): Promise<HealthProbeResult> {
  const startedAt = Date.now();
  let isOperational = false;
  let statusCode: number | null = null;
  let payloadSnippet = "";

  try {
    const res = await fetch(targetUrl, { cache: "no-store" });
    statusCode = res.status;
    isOperational = res.ok;
    const data: unknown = await res.json();
    payloadSnippet = JSON.stringify(data, null, 2);
  } catch (err) {
    isOperational = false;
    payloadSnippet = JSON.stringify(
      {
        error: err instanceof Error ? err.message : "Health check request failed",
      },
      null,
      2
    );
  }

  return {
    isOperational,
    statusCode,
    latencyMs: Date.now() - startedAt,
    serverTimestamp: new Date().toISOString(),
    payloadSnippet,
  };
}

export default async function HealthPage() {
  const targetUrl =
    process.env.HEALTH_CHECK_URL ||
    "https://jsonplaceholder.typicode.com/todos/1";

  const {
    isOperational,
    statusCode,
    latencyMs,
    serverTimestamp,
    payloadSnippet,
  } = await runHealthProbe(targetUrl);

  const envReadiness = [
    {
      name: "LLM_API_KEY",
      status: process.env.LLM_API_KEY ? "Configured" : "Missing",
      ok: Boolean(process.env.LLM_API_KEY),
    },
    {
      name: "LLM_API_ENDPOINT",
      status: process.env.LLM_API_ENDPOINT ? "Configured" : "Missing",
      ok: Boolean(process.env.LLM_API_ENDPOINT),
    },
    {
      name: "HEALTH_CHECK_URL",
      status: process.env.HEALTH_CHECK_URL ? "Configured" : "Default",
      ok: true,
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            System Health
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Live dynamic probe and environment readiness status.
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs font-medium ${
            isOperational
              ? "bg-emerald-50 text-status-ok"
              : "bg-rose-50 text-status-warn"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              isOperational ? "bg-status-ok" : "bg-status-warn"
            }`}
          />
          {isOperational ? "Operational" : "Degraded"}
        </span>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-xs font-medium text-text-muted">Response Latency</p>
          <p className="mt-2 font-mono text-xl font-semibold text-text-primary">
            {latencyMs} ms
          </p>
          <p className="mt-1 font-mono text-xs text-text-muted">
            HTTP {statusCode ?? "N/A"}
          </p>
        </div>

        <div className="rounded-lg border border-border bg-surface p-4 sm:col-span-2">
          <p className="text-xs font-medium text-text-muted">
            Server Timestamp (ISO)
          </p>
          <p className="mt-2 break-all font-mono text-sm font-semibold text-text-primary">
            {serverTimestamp}
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Uncached dynamic server render
          </p>
        </div>
      </section>

      <section className="space-y-2 rounded-lg border border-border bg-surface p-4 sm:p-5">
        <h2 className="text-sm font-semibold text-text-primary">
          Environment Readiness
        </h2>
        <p className="text-xs text-text-muted">
          Boolean presence checks only. Secret values are never exposed.
        </p>

        <dl className="mt-3 divide-y divide-border border-t border-border">
          {envReadiness.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-4 py-2.5"
            >
              <dt className="font-mono text-xs text-text-primary">
                {item.name}
              </dt>
              <dd
                className={`font-mono text-xs font-medium ${
                  item.ok ? "text-status-ok" : "text-status-warn"
                }`}
              >
                {item.status}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-2 rounded-lg border border-border bg-surface p-4 sm:p-5">
        <h2 className="text-sm font-semibold text-text-primary">
          Probe Payload Snippet
        </h2>
        <pre className="overflow-x-auto rounded-md border border-border bg-bg p-3 font-mono text-xs text-text-primary">
          {payloadSnippet}
        </pre>
      </section>
    </div>
  );
}
