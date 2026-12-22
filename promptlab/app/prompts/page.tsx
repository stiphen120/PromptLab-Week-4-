import Link from "next/link";
import { PROMPTS } from "@/lib/mock-data";

export default function PromptsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Prompt Library
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          Versioned prompt templates ready for evaluation and playground testing.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PROMPTS.map((prompt) => (
          <Link
            key={prompt.id}
            href={`/prompts/${prompt.id}`}
            className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-5 transition-colors hover:border-zinc-300"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-sm font-semibold text-text-primary group-hover:text-accent">
                  {prompt.name}
                </h2>
                <span className="shrink-0 rounded border border-border bg-bg px-2 py-0.5 font-mono text-xs text-text-muted">
                  {prompt.version}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-text-muted">
                {prompt.description}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
              <div className="flex flex-wrap gap-1.5">
                {prompt.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[11px] text-text-muted">
                {prompt.model}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
