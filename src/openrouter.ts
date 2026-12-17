// One model call through OpenRouter's chat completions API, streamed. The same request shape serves every maker's
// models; the bill for each call comes back with it (`usage.cost`).
import type { ModelCall, ModelReply, Usage } from "./loop.ts";
import type { Model } from "./models.ts";

const URL = "https://openrouter.ai/api/v1/chat/completions";

/** The longest answer, reasoning included. */
export const MAX_TOKENS = 100_000;

/** Who served each call, for the records: OpenRouter spreads a model over several hosts. */
export interface Served {
  provider: string;
  model: string;
  /** From the request to the end of the answer, without the wait for a busy host. */
  seconds: number;
}

interface Chunk {
  model?: string;
  provider?: string;
  error?: { code?: number | string; message?: string; metadata?: { raw?: string } };
  choices?: Array<{ delta?: { content?: string | null; refusal?: string | null }; finish_reason?: string | null; error?: { message?: string } }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    cost?: number;
    prompt_tokens_details?: { cached_tokens?: number; cache_write_tokens?: number };
    completion_tokens_details?: { reasoning_tokens?: number };
  };
}

const wait = (ms: number, signal?: AbortSignal): Promise<void> => new Promise((resolve, reject) => {
  const timer = setTimeout(resolve, ms);
  signal?.addEventListener("abort", () => { clearTimeout(timer); reject(signal.reason as Error); }, { once: true });
});

export function openRouterCall(model: Model, key: string, onServed: (served: Served, usage: Usage) => void = () => undefined): ModelCall {
  return async ({ system, turns, signal, onProgress }) => {
    // Claude caches only what is marked; the others do it by themselves, or not at all.
    const mark = model.id.startsWith("anthropic/") ? { cache_control: { type: "ephemeral" } } : {};
    const body = JSON.stringify({
      model: model.id,
      stream: true,
      max_tokens: Math.min(MAX_TOKENS, model.maxTokens ?? MAX_TOKENS),
      ...(model.reasoning ? { reasoning: model.reasoning } : {}),
      // Only hosts that honour every setting above.
      provider: { require_parameters: true },
      messages: [
        { role: "system", content: [{ type: "text", text: system, ...mark }] },
        ...turns.map(({ role, text, image }) => ({
          role,
          content: image
            ? [{ type: "image_url", image_url: { url: `data:${image.mediaType};base64,${Buffer.from(image.bytes).toString("base64")}` } }, { type: "text", text, ...mark }]
            : text
        }))
      ]
    });
    let response: Response;
    let started = Date.now();
    for (let attempt = 1; ; attempt++) {
      started = Date.now();
      response = await fetch(URL, { method: "POST", signal, body, headers: { authorization: `Bearer ${key}`, "content-type": "application/json", "x-title": "plandl-bench" } });
      if (response.ok) break;
      // Only the message: the rest of the error names the account.
      const error = ((await response.json().catch(() => undefined)) as Chunk | undefined)?.error;
      const said = [error?.message, error?.metadata?.raw].filter(Boolean).join(" ").slice(0, 400);
      // 402 "given your current in-flight requests": OpenRouter sets aside the longest answer's price for each call.
      const busy = response.status === 429 || response.status >= 500 || (response.status === 402 && said.includes("in-flight"));
      if (attempt === (response.status === 402 ? 12 : 5) || !busy) throw new Error(`OpenRouter ${response.status}: ${said}`);
      await wait(Math.min(60_000, 4000 * 2 ** (attempt - 1)), signal);
    }

    let text = "";
    let stop: ModelReply["stop"] = "end";
    let finished = false;
    const usage: Usage = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, cost: 0 };
    const served: Served = { provider: "", model: model.id, seconds: 0 };
    let failure: string | undefined;
    const read = (chunk: Chunk): void => {
      served.provider = chunk.provider ?? served.provider;
      served.model = chunk.model ?? served.model;
      const choice = chunk.choices?.[0];
      if (choice?.delta?.content) {
        text += choice.delta.content;
        onProgress?.(text.length);
      }
      if (choice?.finish_reason) {
        finished = true;
        if (choice.finish_reason === "length") stop = "length";
        else if (choice.finish_reason === "content_filter" || choice.delta?.refusal) stop = "refused";
        else if (choice.finish_reason === "error") failure = choice.error?.message ?? "the host failed while answering";
      }
      if (chunk.error) failure = chunk.error.message ?? "the host failed while answering";
      if (chunk.usage) {
        const { prompt_tokens: prompt = 0, completion_tokens: output = 0, cost = 0, prompt_tokens_details: from, completion_tokens_details: into } = chunk.usage;
        usage.cacheRead = from?.cached_tokens ?? 0;
        usage.cacheWrite = from?.cache_write_tokens ?? 0;
        usage.input = prompt - usage.cacheRead - usage.cacheWrite;
        usage.output = output;
        usage.reasoning = into?.reasoning_tokens ?? 0;
        usage.cost = cost;
      }
    };
    let pending = "";
    const decoder = new TextDecoder();
    for await (const bytes of response.body!) {
      pending += decoder.decode(bytes as Uint8Array, { stream: true });
      const lines = pending.split("\n");
      pending = lines.pop()!;
      for (const line of lines) if (line.startsWith("data: ") && !line.startsWith("data: [DONE]")) read(JSON.parse(line.slice(6)) as Chunk);
    }
    // What was billed counts, also when the answer is of no use.
    served.seconds = Math.round((Date.now() - started) / 100) / 10;
    onServed(served, usage);
    if (failure !== undefined) throw new Error(`${served.provider}: ${failure}`.slice(0, 400));
    if (!finished) throw new Error(`${served.provider}: the answer broke off`);
    return { text, usage, stop };
  };
}
