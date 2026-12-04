// The only file that holds model ids. A unit test enforces this and the allowlist.
// Prices are USD per million tokens, from the provider pricing pages (checked 25 October 2026).
// Haiku uses effort "low" for fast first-token latency; Luna uses "medium"; Sonnet uses "high" for complex queries.

export type ModelKey = "haiku" | "luna" | "sonnet" | "sol" | "nemotron";
export type Provider = "anthropic" | "openai" | "nvidia";
export type Effort = "low" | "medium" | "high";

export type ModelSpec = {
  provider: Provider;
  id: string;
  display: string;
  effort: Effort;
  maxTokens: number;
  contextBudget: number;
  pricePerM: { in: number; cachedIn: number; out: number };
};

export const MODELS = {
  haiku: { provider: "anthropic", id: "claude-haiku-5-5", display: "Claude Haiku 5.5", effort: "low", maxTokens: 2500, contextBudget: 3000, pricePerM: { in: 0.1, cachedIn: 0.01, out: 0.5 } },
  luna: { provider: "openai", id: "gpt-6-luna", display: "GPT 6 Luna", effort: "medium", maxTokens: 2000, contextBudget: 3000, pricePerM: { in: 0.1, cachedIn: 0.01, out: 0.5 } },
  sonnet: { provider: "anthropic", id: "claude-sonnet-5-5", display: "Claude Sonnet 5.5", effort: "high", maxTokens: 2500, contextBudget: 4500, pricePerM: { in: 3, cachedIn: 0.3, out: 15 } },
  sol: { provider: "openai", id: "gpt-6.2-sol", display: "GPT 6.2 Sol", effort: "medium", maxTokens: 2000, contextBudget: 4500, pricePerM: { in: 2, cachedIn: 0.1, out: 10 } },
  nemotron: { provider: "nvidia", id: "nvidia/nemotron-3.5-super-vl-120b-a12b", display: "Nemotron 3.5 Super", effort: "low", maxTokens: 1200, contextBudget: 3000, pricePerM: { in: 0, cachedIn: 0, out: 0 } }
} as const satisfies Record<ModelKey, ModelSpec>;

export const MODEL_KEYS = Object.keys(MODELS) as ModelKey[];

// The eval sends this id to check that a bad id surfaces as a config error. It is not a model.
export const PROBE_BAD_ID = "ttc-ask-probe-not-a-model";

export function isModelKey(value: unknown): value is ModelKey {
  return typeof value === "string" && (MODEL_KEYS as string[]).includes(value);
}

// Cost in USD. Cache writes on Anthropic cost 1.25x the input price.
export function costUsd(key: ModelKey, usage: { inputTokens: number; outputTokens: number; cacheReadTokens: number; cacheWriteTokens?: number }): number {
  const p = MODELS[key].pricePerM;
  const write = usage.cacheWriteTokens ?? 0;
  const fresh = Math.max(0, usage.inputTokens - usage.cacheReadTokens - write);
  return (fresh * p.in + usage.cacheReadTokens * p.cachedIn + write * p.in * 1.25 + usage.outputTokens * p.out) / 1e6;
}
