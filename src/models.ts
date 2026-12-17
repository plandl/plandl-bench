// The models compared: from each maker, the newest model of each size that reads pictures and writes text, as OpenRouter
// listed them on 17 December 2026 (https://openrouter.ai/api/v1/models). METHOD.md says what was left out and why.

export interface Model {
  /** Its id on OpenRouter. */
  id: string;
  name: string;
  maker: string;
  /** The day OpenRouter first listed it. */
  listed: string;
  /** US dollars per million tokens, in and out, as listed on 17 December 2026. The results use what was billed. */
  price: [input: number, output: number];
  /** Medium effort, or the nearest above it that the model offers. ON where a model has no levels. */
  reasoning?: { effort: "medium" | "high" } | { enabled: true };
  /** Where it is under MAX_TOKENS of openrouter.ts. */
  maxTokens?: number;
}

const effort = (level: "medium" | "high"): Model["reasoning"] => ({ effort: level });
const ON: Model["reasoning"] = { enabled: true };

export const MODELS: Model[] = [
  { id: "openai/gpt-6.3-astra", name: "GPT-6.3 Astra", maker: "OpenAI", listed: "2026-12-11", price: [8, 40], reasoning: effort("medium") },
  { id: "openai/gpt-6.2-sol", name: "GPT-6.2 Sol", maker: "OpenAI", listed: "2026-11-17", price: [2, 10], reasoning: effort("medium") },
  { id: "openai/gpt-6.1-terra", name: "GPT-6.1 Terra", maker: "OpenAI", listed: "2026-10-26", price: [1, 5], reasoning: effort("medium") },
  { id: "openai/gpt-6-luna", name: "GPT-6 Luna", maker: "OpenAI", listed: "2026-09-22", price: [0.1, 0.5], reasoning: effort("medium") },
  { id: "anthropic/claude-fable-5.2", name: "Claude Fable 5.2", maker: "Anthropic", listed: "2026-11-10", price: [8, 40], reasoning: effort("medium") },
  { id: "anthropic/claude-opus-5.5", name: "Claude Opus 5.5", maker: "Anthropic", listed: "2026-09-22", price: [4, 20], reasoning: effort("medium") },
  { id: "anthropic/claude-sonnet-5.5", name: "Claude Sonnet 5.5", maker: "Anthropic", listed: "2026-09-28", price: [2, 10], reasoning: effort("medium") },
  { id: "anthropic/claude-haiku-5.5", name: "Claude Haiku 5.5", maker: "Anthropic", listed: "2026-10-07", price: [0.1, 0.5], reasoning: effort("medium") },
  { id: "google/gemini-4-carbon", name: "Gemini 4 Carbon", maker: "Google", listed: "2026-11-10", price: [4, 20], reasoning: effort("medium") },
  { id: "google/gemini-4-argon", name: "Gemini 4 Argon", maker: "Google", listed: "2026-10-13", price: [4, 20], reasoning: effort("medium") },
  { id: "google/gemini-4-neon", name: "Gemini 4 Neon", maker: "Google", listed: "2026-11-18", price: [3, 15], reasoning: effort("medium") },
  { id: "google/gemini-4-hydrogen", name: "Gemini 4 Hydrogen", maker: "Google", listed: "2026-11-12", price: [1.5, 7.5], reasoning: effort("medium") },
  { id: "google/gemma-4-31b-it", name: "Gemma 4 31B", maker: "Google", listed: "2026-04-02", price: [0.2, 0.4], reasoning: ON, maxTokens: 16384 },
  { id: "x-ai/grok-4.7", name: "Grok 4.7", maker: "SpaceXSI", listed: "2026-09-21", price: [2, 6], reasoning: effort("medium") },
  { id: "z-ai/glm-5.4", name: "GLM 5.4", maker: "Z.ai", listed: "2026-12-02", price: [1.4, 4.4], reasoning: effort("high") },
  { id: "z-ai/glm-5.3-flash", name: "GLM 5.3 Flash", maker: "Z.ai", listed: "2026-08-26", price: [0.074, 0.24], reasoning: effort("high") },
  { id: "moonshotai/kimi-k3.1-pro", name: "Kimi K3.1 Pro", maker: "MoonshotAI", listed: "2026-10-23", price: [0.207, 8.1], reasoning: effort("high") },
  { id: "qwen/qwen4-max", name: "Qwen4 Max", maker: "Qwen", listed: "2026-11-16", price: [1.425, 4.275], reasoning: effort("high") },
  { id: "qwen/qwen4-35b-a3b", name: "Qwen4 35B A3B", maker: "Qwen", listed: "2026-12-04", price: [0.02, 0.15], reasoning: effort("high"), maxTokens: 65536 },
  { id: "qwen/qwen3.8-flash", name: "Qwen3.8 Flash", maker: "Qwen", listed: "2026-08-27", price: [0.15, 0.47], reasoning: ON },
  { id: "deepseek/deepseek-v4.1-flash-1214", name: "DeepSeek V4.1 Flash 1214", maker: "DeepSeek", listed: "2026-12-14", price: [0.034, 0.46], reasoning: effort("high") },
  { id: "meta/muse-wonder", name: "Muse Wonder", maker: "Meta", listed: "2026-10-12", price: [4, 20], reasoning: effort("medium") },
  { id: "meta/muse-spark-1.3", name: "Muse Spark 1.3", maker: "Meta", listed: "2026-09-03", price: [1.25, 4.25], reasoning: effort("medium") },
  { id: "meta/muse-ember-1.1", name: "Muse Ember 1.1", maker: "Meta", listed: "2026-12-08", price: [0.07, 0.35], reasoning: effort("medium") },
  { id: "minimax/minimax-m4", name: "MiniMax M4", maker: "MiniMax", listed: "2026-12-03", price: [0.8, 3.1], reasoning: effort("medium") },
  { id: "stepfun/step-5", name: "Step 5", maker: "StepFun", listed: "2026-11-30", price: [1, 2.7], reasoning: effort("medium") },
  { id: "mistralai/mistral-large-4-0", name: "Mistral Large 4", maker: "Mistral", listed: "2026-10-06", price: [0.7, 2.1], reasoning: effort("high") },
  { id: "nvidia/nemotron-3.5-super-vl", name: "Nemotron 3.5 Super VL", maker: "NVIDIA", listed: "2026-10-15", price: [0.15, 0.47], reasoning: ON },
  { id: "tencent/hy4", name: "Hy4", maker: "Tencent", listed: "2026-11-04", price: [0.417, 1.2505], reasoning: effort("high"), maxTokens: 65536 },
  { id: "xiaomi/mimo-v2.6-pro", name: "MiMo-V2.6-Pro", maker: "Xiaomi", listed: "2026-09-22", price: [0.435, 0.87], reasoning: ON },
  { id: "bytedance-seed/seed-2-1-turbo", name: "Seed 2.1 Turbo", maker: "ByteDance Seed", listed: "2026-08-12", price: [0.5, 2.5], reasoning: ON },
  { id: "thinkingmachines/inkling-2-small", name: "Inkling 2 Small", maker: "Thinking Machines", listed: "2026-11-10", price: [0.15, 0.5], reasoning: effort("medium") },
  { id: "amazon/nova-2-lite-v1", name: "Nova 2 Lite", maker: "Amazon", listed: "2025-12-02", price: [0.33, 2.75], reasoning: ON, maxTokens: 65535 },
  { id: "cohere/command-a-plus", name: "Command A+", maker: "Cohere", listed: "2026-09-22", price: [0.3, 1.5], reasoning: ON, maxTokens: 64000 },
  { id: "inclusionai/ling-3.2-air", name: "Ling 3.2 Air", maker: "inclusionAI", listed: "2026-11-25", price: [0.5, 1], reasoning: ON, maxTokens: 32768 },
  { id: "elorian/glimpse", name: "Glimpse", maker: "Elorian", listed: "2026-10-17", price: [0.6, 3], reasoning: ON }
];
