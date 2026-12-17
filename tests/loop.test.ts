import assert from "node:assert/strict";
import { createServer } from "node:http";
import { test } from "node:test";
import { importPlan, importPrompt } from "../src/loop.ts";
import type { ModelCall, ModelRequest, PlanImage } from "../src/loop.ts";
import { MODELS } from "../src/models.ts";
import { openRouterCall } from "../src/openrouter.ts";

const PLAN = `VERSION 1.0
GRID LINES_X=[4m,8m] LINES_Y=[5m]
ROOM NAME=Living TYPE=LIVING X=[0,1] Y=[0,1]
ROOM NAME=Bedroom TYPE=BEDROOM X=[1,2] Y=[0,1]
DOOR BETWEEN=[OUTSIDE,Living] SIDE=LEFT WIDTH=900mm AT=CENTER
DOOR WALL=Bedroom_LEFT OFFSET=100mm WIDTH=800mm
`;
const IMAGE: PlanImage = { bytes: new Uint8Array([1, 2, 3]), mediaType: "image/png" };
const usage = { input: 1, output: 1, cacheRead: 0, cacheWrite: 0, reasoning: 0, cost: 0.5 };
const answer = (plan: string): string => `SCALE: labelled\nFRAME: 100 100 900 900\n\`\`\`plandl\n${plan}\`\`\``;

function scripted(...answers: string[]): { call: ModelCall; asked: ModelRequest[] } {
  const asked: ModelRequest[] = [];
  return { asked, call: (request) => {
    asked.push({ ...request, turns: [...request.turns] });
    const text = answers.shift();
    return text === undefined ? Promise.reject(new Error("asked too often")) : Promise.resolve({ text, usage, stop: "end" });
  } };
}

test("a clean first answer ends the import", async () => {
  const { call, asked } = scripted(answer(PLAN));
  const result = await importPlan({ image: IMAGE, call });
  assert.ok(result.ok);
  assert.deepEqual([result.source, result.rounds, result.errors, result.usage.cost], [PLAN, 1, [0], 0.5]);
  assert.ok(asked[0]!.turns[0]!.image);
});

test("errors go back with their lines, and lines still wrong after the last round are left out", async () => {
  const bad = answer(`${PLAN}BED WALL=Attic_TOP OFFSET=0mm WIDTH=900mm\n`);
  const { call, asked } = scripted(bad, bad, bad);
  const result = await importPlan({ image: IMAGE, call });
  assert.ok(result.ok && result.rounds === 3);
  assert.deepEqual(result.dropped, ["BED WALL=Attic_TOP OFFSET=0mm WIDTH=900mm"]);
  assert.match(asked[1]!.turns.at(-1)!.text, /Line 7 \(BED WALL=Attic_TOP/);
});

test("a model that sees no plan, or writes none, gives no valid plan", async () => {
  const not = await importPlan({ image: IMAGE, call: scripted("NOT_A_PLAN: a cat").call });
  assert.ok(!not.ok && not.reason === "not-a-plan" && not.message === "a cat");
  const none = await importPlan({ image: IMAGE, call: scripted("Hm.", "Hm.", "Hm.").call });
  assert.ok(!none.ok && none.reason === "invalid");
});

test("the model is given the main specification", () => {
  assert.match(importPrompt(), /THE PLANDL LANGUAGE/);
  assert.ok(importPrompt().length > 60_000);
});

test("OpenRouter's stream is read whole: text, the bill, the host, and a failure in the middle", async () => {
  let sent: Record<string, unknown> = {};
  let body = "";
  const server = createServer((request, response) => {
    let text = "";
    request.on("data", (part: Buffer) => { text += part; }).on("end", () => {
      sent = JSON.parse(text) as Record<string, unknown>;
      response.writeHead(200, { "content-type": "text/event-stream" });
      // Split inside a line, as networks do.
      response.write(body.slice(0, 70));
      setTimeout(() => response.end(body.slice(70)), 10);
    });
  });
  await new Promise<void>((resolve) => server.listen(0, resolve));
  const real = globalThis.fetch;
  globalThis.fetch = ((_url: string, init: RequestInit) => real(`http://localhost:${(server.address() as { port: number }).port}`, init)) as typeof fetch;
  try {
    const event = (data: unknown): string => `data: ${JSON.stringify(data)}\n\n`;
    body = `: OPENROUTER PROCESSING\n\n${event({ provider: "Host", model: "m-1", choices: [{ delta: { content: "Grüß" } }] })}${event({ choices: [{ delta: { content: " dich" }, finish_reason: "length" }] })}${event({ choices: [], usage: { prompt_tokens: 100, completion_tokens: 20, cost: 0.25, prompt_tokens_details: { cached_tokens: 60 }, completion_tokens_details: { reasoning_tokens: 5 } } })}data: [DONE]\n\n`;
    const served: string[] = [];
    const call = openRouterCall(MODELS.find(({ id }) => id === "anthropic/claude-opus-5.5")!, "test", ({ provider, model }) => served.push(`${provider} ${model}`));
    const reply = await call({ system: "S", turns: [{ role: "user", text: "T", image: IMAGE }] });
    assert.deepEqual(reply, { text: "Grüß dich", stop: "length", usage: { input: 40, output: 20, cacheRead: 60, cacheWrite: 0, reasoning: 5, cost: 0.25 } });
    assert.deepEqual(served, ["Host m-1"]);
    assert.deepEqual([sent.model, sent.reasoning, sent.max_tokens], ["anthropic/claude-opus-5.5", { effort: "medium" }, 100000]);
    body = `${event({ provider: "Host", choices: [{ delta: { content: "half of it" } }] })}${event({ error: { message: "overloaded" }, choices: [{ delta: {}, finish_reason: "error" }] })}`;
    await assert.rejects(call({ system: "S", turns: [{ role: "user", text: "T" }] }), /Host: overloaded/);
    body = `${event({ provider: "Host", choices: [{ delta: { content: "a long enough half of an answer, cut" } }] })}`;
    await assert.rejects(call({ system: "S", turns: [{ role: "user", text: "T" }] }), /broke off/);
  } finally {
    globalThis.fetch = real;
    server.close();
  }
});
