import Link from "next/link";
import { PromptPlayground } from "@/components/PromptPlayground";
import { getPromptById } from "@/lib/mock-data";

export default async function PromptDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const prompt = getPromptById(id);

  if (!prompt) {
    return (
      <div className="space-y-4 rounded-lg border border-border bg-surface p-6">
        <h1 className="text-lg font-semibold text-text-primary">
          Prompt not found
        </h1>
        <p className="text-sm text-text-muted">
          No prompt template matched the identifier{" "}
          <code className="rounded bg-bg px-1.5 py-0.5 font-mono text-xs">
            {id}
          </code>
          .
        </p>
        <Link
          href="/prompts"
          className="inline-flex items-center rounded-md border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text-primary hover:bg-zinc-100"
        >
          Back to Prompt Library
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/prompts"
          className="text-xs font-medium text-text-muted hover:text-text-primary"
        >
          &larr; Prompt Library
        </Link>
        <span className="font-mono text-xs text-text-muted">
          Updated {prompt.updatedAt}
        </span>
      </div>

      <header className="space-y-2 rounded-lg border border-border bg-surface p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            {prompt.name}
          </h1>
          <span className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-xs text-text-muted">
            {prompt.version}
          </span>
        </div>
        <p className="text-sm text-text-muted">{prompt.description}</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {prompt.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <PromptPlayground
        promptName={prompt.name}
        model={prompt.model}
        initialSystemPrompt={prompt.systemPrompt}
        initialTestInput={prompt.sampleInput}
      />
    </div>
  );
}
