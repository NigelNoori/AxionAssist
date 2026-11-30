/**
 * Model catalogue. Prices are USD per 1M tokens and are used for cost/credit
 * accounting only — update them from each provider's pricing page.
 * Model ids can be overridden with env vars without touching code.
 */
export type ProviderId = "anthropic" | "google" | "openai";

export interface ModelInfo {
  id: string;
  label: string;
  provider: ProviderId;
  inputPerMTok: number;
  outputPerMTok: number;
  description: string;
}

export const MODELS: ModelInfo[] = [
  {
    id: process.env.AXION_MODEL_CLAUDE ?? "claude-sonnet-5-5",
    label: "Claude Sonnet",
    provider: "anthropic",
    inputPerMTok: 3,
    outputPerMTok: 15,
    description: "Best for agents, coding and long documents.",
  },
  {
    id: process.env.AXION_MODEL_CLAUDE_FAST ?? "claude-haiku-5-5",
    label: "Claude Haiku",
    provider: "anthropic",
    inputPerMTok: 1,
    outputPerMTok: 5,
    description: "Fast and cheap for chat and classification.",
  },
  {
    id: process.env.AXION_MODEL_GEMINI ?? "gemini-3.5-flash",
    label: "Gemini Flash",
    provider: "google",
    inputPerMTok: 0.3,
    outputPerMTok: 2.5,
    description: "Very fast, great for high-volume tasks.",
  },
  {
    id: process.env.AXION_MODEL_OPENAI ?? "gpt-6-astra",
    label: "GPT",
    provider: "openai",
    inputPerMTok: 2.5,
    outputPerMTok: 10,
    description: "Strong general-purpose model.",
  },
];

/** 1 credit = $0.001 of model cost, rounded up (tune to your margins). */
export const USD_PER_CREDIT = 0.001;

export function findModel(id?: string | null): ModelInfo | undefined {
  return MODELS.find((m) => m.id === id);
}

export function costUsd(model: ModelInfo, inputTokens: number, outputTokens: number) {
  return (inputTokens / 1_000_000) * model.inputPerMTok + (outputTokens / 1_000_000) * model.outputPerMTok;
}

export function creditsFor(usd: number) {
  return Math.max(1, Math.ceil(usd / USD_PER_CREDIT));
}
