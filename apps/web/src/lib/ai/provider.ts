import "server-only";
import { createAnthropic } from "@ai-sdk/anthropic";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import { MODELS, findModel, type ModelInfo, type ProviderId } from "./models";

const KEY_ENV: Record<ProviderId, string> = {
  anthropic: "ANTHROPIC_API_KEY",
  google: "GOOGLE_GENERATIVE_AI_API_KEY",
  openai: "OPENAI_API_KEY",
};

export function isProviderConfigured(provider: ProviderId) {
  const v = process.env[KEY_ENV[provider]];
  return !!v && !v.startsWith("MY_");
}

export function availableModels(): ModelInfo[] {
  return MODELS.filter((m) => isProviderConfigured(m.provider));
}

/**
 * Resolve a model id to an AI SDK language model.
 * Falls back to the first configured model. `apiKey` lets a workspace bring its own key.
 */
export function getLanguageModel(modelId?: string | null, apiKey?: string) {
  const requested = findModel(modelId);
  const model =
    requested && (apiKey || isProviderConfigured(requested.provider)) ? requested : availableModels()[0];
  if (!model) return null;

  switch (model.provider) {
    case "anthropic":
      return { info: model, model: createAnthropic({ apiKey: apiKey ?? process.env.ANTHROPIC_API_KEY })(model.id) };
    case "google":
      return {
        info: model,
        model: createGoogleGenerativeAI({ apiKey: apiKey ?? process.env.GOOGLE_GENERATIVE_AI_API_KEY })(model.id),
      };
    case "openai":
      return { info: model, model: createOpenAI({ apiKey: apiKey ?? process.env.OPENAI_API_KEY })(model.id) };
  }
}
