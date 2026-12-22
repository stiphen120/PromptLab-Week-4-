"use client";

import { useState } from "react";

interface PromptPlaygroundProps {
  promptName: string;
  model: string;
  initialSystemPrompt: string;
  initialTestInput: string;
}

export function PromptPlayground({
  promptName,
  model,
  initialSystemPrompt,
  initialTestInput,
}: PromptPlaygroundProps) {
  const [systemPrompt, setSystemPrompt] = useState(initialSystemPrompt);
  const [testInput, setTestInput] = useState(initialTestInput);
  const [output, setOutput] = useState<string | null>(null);
  const [lastRunMeta, setLastRunMeta] = useState<{
    latencyMs: number;
    tokens: number;
  } | null>(null);

  function handleRunMock() {
    const trimmedInput = testInput.trim();
    const previewSnippet =
      trimmedInput.length > 140
        ? `${trimmedInput.slice(0, 140)}...`
        : trimmedInput || "(empty input)";

    const simulated = JSON.stringify(
      {
        prompt: promptName,
        model,
        status: "ok",
        system_prompt_chars: systemPrompt.length,
        input_preview: previewSnippet,
        result:
          "Simulated completion: Structured evaluation passed all schema and tone assertions.",
      },
      null,
      2
    );

    setOutput(simulated);
    setLastRunMeta({
      latencyMs: 280 + (trimmedInput.length % 190),
      tokens: Math.max(48, Math.round((systemPrompt.length + trimmedInput.length) / 4)),
    });
  }

  return (
    <section className="space-y-4 rounded-lg border border-border bg-surface p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div>
          <h2 className="text-sm font-semibold text-text-primary">Playground</h2>
          <p className="text-xs text-text-muted">
            Test prompt instructions locally using simulated responses.
          </p>
        </div>
        <span className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-xs text-text-muted">
          {model}
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="system-prompt"
            className="mb-1.5 block text-xs font-medium text-text-primary"
          >
            System Prompt
          </label>
          <textarea
            id="system-prompt"
            rows={4}
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
            className="w-full rounded-md border border-border bg-bg px-3 py-2 font-mono text-xs text-text-primary focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="test-input"
            className="mb-1.5 block text-xs font-medium text-text-primary"
          >
            Test Input
          </label>
          <textarea
            id="test-input"
            rows={4}
            value={testInput}
            onChange={(e) => setTestInput(e.target.value)}
            placeholder="Enter sample user input..."
            className="w-full rounded-md border border-border bg-bg px-3 py-2 font-mono text-xs text-text-primary focus:border-accent focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleRunMock}
            className="inline-flex items-center rounded-md bg-accent px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            Run Test (Mock)
          </button>

          {lastRunMeta && (
            <p className="font-mono text-xs text-text-muted">
              {lastRunMeta.latencyMs} ms · ~{lastRunMeta.tokens} tokens
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-text-primary">
            Simulated Output
          </span>
          {output && (
            <span className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-status-ok">
              Mock Pass
            </span>
          )}
        </div>

        {output ? (
          <pre className="overflow-x-auto rounded-md border border-border bg-bg p-3 font-mono text-xs text-text-primary">
            {output}
          </pre>
        ) : (
          <div className="rounded-md border border-dashed border-border bg-bg p-4 text-xs text-text-muted">
            Click &ldquo;Run Test (Mock)&rdquo; to preview a simulated model output.
          </div>
        )}
      </div>
    </section>
  );
}
