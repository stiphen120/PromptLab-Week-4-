export interface PromptTemplate {
  id: string;
  name: string;
  version: string;
  description: string;
  tags: string[];
  model: string;
  updatedAt: string;
  systemPrompt: string;
  sampleInput: string;
}

export interface EvalRun {
  id: string;
  promptId: string;
  promptName: string;
  model: string;
  latencyMs: number;
  status: "Pass" | "Fail";
  timestamp: string;
}

export const PROMPTS: PromptTemplate[] = [
  {
    id: "bug-triage-assistant",
    name: "Bug Triage Assistant",
    version: "v1.4",
    description:
      "Classifies incoming issue reports by severity, component ownership, and reproducibility.",
    tags: ["triage", "classification", "support"],
    model: "gpt-4o-mini",
    updatedAt: "2026-12-18",
    systemPrompt:
      "You are a senior engineering triage assistant. Given a bug report, output a concise JSON summary with severity (P0-P3), suspected component, and missing reproduction details.",
    sampleInput:
      "Title: Export CSV button hangs on Safari 18\nSteps: Open /runs, click Export CSV with >500 rows. Spinner never stops and console shows RangeError.",
  },
  {
    id: "sql-query-explainer",
    name: "SQL Query Explainer",
    version: "v1.2",
    description:
      "Translates complex PostgreSQL queries into plain-English execution steps and flags index bottlenecks.",
    tags: ["sql", "postgres", "devtools"],
    model: "claude-3-5-sonnet",
    updatedAt: "2026-12-15",
    systemPrompt:
      "You are a database performance engineer. Explain the provided SQL query step by step in plain English, then highlight any potential full-table scans or missing indexes.",
    sampleInput:
      "SELECT u.id, COUNT(r.id) AS total_runs FROM users u LEFT JOIN eval_runs r ON r.user_id = u.id WHERE r.created_at > NOW() - INTERVAL '7 days' GROUP BY u.id ORDER BY total_runs DESC;",
  },
  {
    id: "pr-summary-generator",
    name: "PR Summary Generator",
    version: "v2.0",
    description:
      "Generates structured pull request summaries with change highlights, risk areas, and test coverage notes.",
    tags: ["git", "code-review", "ci"],
    model: "gpt-4o",
    updatedAt: "2026-12-20",
    systemPrompt:
      "Summarize the diff into three short sections: What Changed, Risk & Rollback Notes, and Verification Steps. Keep each bullet under 18 words.",
    sampleInput:
      "Modified app/health/page.tsx to add dynamic fetch timing and environment readiness booleans without exposing secret values.",
  },
  {
    id: "json-extractor",
    name: "JSON Extractor",
    version: "v1.1",
    description:
      "Extracts strict schema-compliant JSON entities from unstructured logs and webhook payloads.",
    tags: ["extraction", "json", "structured"],
    model: "gemini-2.0-flash",
    updatedAt: "2026-12-12",
    systemPrompt:
      "Extract customer_id, plan_tier, and error_code from the input text. Return valid JSON only. Use null for any missing field.",
    sampleInput:
      "Webhook failed for acme-corp (id: cust_94821) on Enterprise tier with HTTP 429 rate_limit_exceeded at 14:22 UTC.",
  },
];

export const EVAL_RUNS: EvalRun[] = [
  {
    id: "run_9842",
    promptId: "pr-summary-generator",
    promptName: "PR Summary Generator",
    model: "gpt-4o",
    latencyMs: 642,
    status: "Pass",
    timestamp: "2026-12-22 16:40",
  },
  {
    id: "run_9841",
    promptId: "bug-triage-assistant",
    promptName: "Bug Triage Assistant",
    model: "gpt-4o-mini",
    latencyMs: 318,
    status: "Pass",
    timestamp: "2026-12-22 16:12",
  },
  {
    id: "run_9840",
    promptId: "json-extractor",
    promptName: "JSON Extractor",
    model: "gemini-2.0-flash",
    latencyMs: 284,
    status: "Pass",
    timestamp: "2026-12-22 15:55",
  },
  {
    id: "run_9839",
    promptId: "sql-query-explainer",
    promptName: "SQL Query Explainer",
    model: "claude-3-5-sonnet",
    latencyMs: 1120,
    status: "Fail",
    timestamp: "2026-12-22 14:30",
  },
  {
    id: "run_9838",
    promptId: "bug-triage-assistant",
    promptName: "Bug Triage Assistant",
    model: "gpt-4o-mini",
    latencyMs: 345,
    status: "Pass",
    timestamp: "2026-12-22 13:18",
  },
  {
    id: "run_9837",
    promptId: "json-extractor",
    promptName: "JSON Extractor",
    model: "gpt-4o-mini",
    latencyMs: 410,
    status: "Pass",
    timestamp: "2026-12-22 11:05",
  },
];

export function getPromptById(id: string): PromptTemplate | undefined {
  return PROMPTS.find((prompt) => prompt.id === id);
}
