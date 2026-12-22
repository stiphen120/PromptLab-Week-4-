"use client";

import { useState } from "react";

const MODEL_OPTIONS = [
  "gpt-4o-mini",
  "gpt-4o",
  "claude-3-5-sonnet",
  "gemini-2.0-flash",
];

export default function SettingsPage() {
  const [defaultModel, setDefaultModel] = useState("gpt-4o-mini");
  const [endpointPreview, setEndpointPreview] = useState(
    "https://api.example.com/v1"
  );
  const [savedNotice, setSavedNotice] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSavedNotice(true);
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold tracking-tight text-text-primary">
          Settings
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          Workspace preferences for default evaluation model and endpoint preview.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl space-y-5 rounded-lg border border-border bg-surface p-5 sm:p-6"
      >
        <div>
          <label
            htmlFor="default-model"
            className="mb-1.5 block text-xs font-medium text-text-primary"
          >
            Default Model
          </label>
          <select
            id="default-model"
            value={defaultModel}
            onChange={(e) => {
              setDefaultModel(e.target.value);
              setSavedNotice(false);
            }}
            className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-text-primary focus:border-accent focus:outline-none"
          >
            {MODEL_OPTIONS.map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="endpoint-preview"
            className="mb-1.5 block text-xs font-medium text-text-primary"
          >
            API Endpoint URL Preview
          </label>
          <input
            id="endpoint-preview"
            type="url"
            value={endpointPreview}
            onChange={(e) => {
              setEndpointPreview(e.target.value);
              setSavedNotice(false);
            }}
            className="w-full rounded-md border border-border bg-bg px-3 py-2 font-mono text-xs text-text-primary focus:border-accent focus:outline-none"
          />
          <p className="mt-1.5 text-xs text-text-muted">
            Placeholder preview only. Runtime secrets are managed via environment variables.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
          <button
            type="submit"
            className="inline-flex items-center rounded-md bg-accent px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            Save Preferences (Placeholder)
          </button>

          {savedNotice && (
            <span className="font-mono text-xs text-status-ok">
              Preferences updated in local UI state (non-persistent).
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
