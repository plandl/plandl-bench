// Runs the benchmark: each model turns the picture into a PlanDL plan (loop.ts), and the plan is scored against the
// right one (score.ts). Every run is kept in results/runs.jsonl with the model's answers, so one that stops goes on
// where it stopped, and the tables can be made again without paying again. README.md says how to use it.
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { CASES, HOUSE, imageOf, truthOf } from "./cases.ts";
import type { Case } from "./cases.ts";
import { fileOf, gallery, issuesOf, marked } from "./gallery.ts";
import { LOOK_AGAIN, importPlan, importPrompt } from "./loop.ts";
import type { Usage } from "./loop.ts";
import { MODELS } from "./models.ts";
import { openRouterCall } from "./openrouter.ts";
import type { Served } from "./openrouter.ts";
import { failures, summary, table } from "./report.ts";
import type { Run } from "./report.ts";
import { score } from "./score.ts";

/** The longest one import may take. */
const TIME_LIMIT = 30 * 60_000;

const { values } = parseArgs({
  options: {
    models: { type: "string" }, cases: { type: "string" }, times: { type: "string", default: "1" }, budget: { type: "string", default: "5" },
    parallel: { type: "string", default: "6" }, report: { type: "boolean", default: false }, prompt: { type: "boolean", default: false }, list: { type: "boolean", default: false }
  }
});

const results = join(import.meta.dirname, "..", "results");
const runsFile = join(results, "runs.jsonl");
const { version: plandl } = JSON.parse(readFileSync(join(import.meta.dirname, "..", "node_modules", "@plandl", "core", "package.json"), "utf8")) as { version: string };
const prompt = createHash("sha256").update(importPrompt()).update(LOOK_AGAIN).digest("hex").slice(0, 8);

const runs = (): Run[] => (existsSync(runsFile) ? readFileSync(runsFile, "utf8").split("\n").filter(Boolean).map((line) => JSON.parse(line) as Run) : [])
  .filter((run) => run.prompt === prompt);
/** Scores a kept plan, so a change to score.ts applies to every run. */
const scored = (run: Run): Run => {
  const entry = CASES.find(({ id }) => id === run.case);
  return entry && !run.failure ? { ...run, score: score(run.ok ? run.source ?? "" : "", truthOf(entry), entry) } : run;
};

function chosen<T>(wanted: string | undefined, all: T[], id: (one: T) => string, groups: Record<string, T[]>): T[] {
  return (wanted ?? "").split(",").filter(Boolean).flatMap((name) => {
    const found = groups[name] ?? all.filter((one) => id(one) === name || id(one).split("/")[1] === name);
    if (found.length === 0) throw new Error(`No ${name}. There are: ${all.map(id).join(", ")}`);
    return found;
  });
}

async function one(model: (typeof MODELS)[number], entry: Case, key: string): Promise<Run> {
  const served: Served[] = [];
  const answers: string[] = [];
  // Adds up what was billed, also for the calls of an import that fails later.
  const usage: Usage = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, cost: 0 };
  const call = openRouterCall(model, key, (by, used) => {
    served.push({ ...by });
    for (const part of Object.keys(usage) as Array<keyof Usage>) usage[part] += used[part];
  });
  const base = { model: model.id, case: entry.id, prompt, plandl, at: new Date().toISOString(), served, usage, answers };
  const seconds = (): number => Math.round(served.reduce((sum, by) => sum + by.seconds, 0) * 10) / 10;
  try {
    const result = await importPlan({
      image: imageOf(entry),
      call: async (request) => {
        const reply = await call(request);
        answers.push(reply.text);
        return reply;
      },
      signal: AbortSignal.timeout(TIME_LIMIT)
    });
    const { ok, rounds, errors, source } = result;
    return { ...base, seconds: seconds(), ok, rounds, errors, ...(source === undefined ? {} : { source }), ...(result.ok ? { dropped: result.dropped } : { reason: result.reason, message: result.message }) };
  } catch (error) {
    return { ...base, seconds: seconds(), ok: false, rounds: answers.length, errors: [], failure: String(error).slice(0, 400) };
  }
}

async function bench(): Promise<void> {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) throw new Error("Set OPENROUTER_API_KEY");
  const models = values.models ? chosen(values.models, MODELS, ({ id }) => id, {}) : MODELS;
  const cases = chosen(values.cases ?? HOUSE, CASES, ({ id }) => id, { all: CASES });
  // A picture that can't be drawn stops the run here, before anything is paid for.
  for (const entry of cases) imageOf(entry);
  const budget = Number(values.budget);
  const done = runs().filter((run) => !run.failure);
  const queue = Array.from({ length: Number(values.times) }, (_, time) => cases.flatMap((entry) => models
    .filter((model) => done.filter((run) => run.model === model.id && run.case === entry.id).length <= time).map((model) => ({ model, entry })))).flat();
  console.log(`${queue.length} imports to run, prompt ${prompt}, PlanDL ${plandl}`);
  mkdirSync(results, { recursive: true });
  let spent = 0;
  const worker = async (): Promise<void> => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      const { model, entry } = next;
      if (spent >= budget) {
        console.log(`budget of $${budget} reached: ${model.id} ${entry.id} not run`);
        continue;
      }
      const run = await one(model, entry, key);
      spent += run.usage.cost;
      appendFileSync(runsFile, `${JSON.stringify(run)}\n`);
      const { score: points } = scored(run);
      console.log(`${run.model} ${run.case}: ${run.failure ?? `${run.ok ? "valid" : run.reason}, ${points!.total.toFixed(1)} points (${points!.uncapped.toFixed(1)} without the cap), errors ${run.errors.join(" > ")}`}, ${run.seconds.toFixed(0)} s, ${run.usage.output} tokens out, $${run.usage.cost.toFixed(4)}`);
    }
  };
  await Promise.all(Array.from({ length: Number(values.parallel) }, worker));
  console.log(`spent $${spent.toFixed(2)}`);
}

function report(): void {
  const all = runs().map(scored);
  const cases = CASES.filter(({ id }) => all.some((run) => run.case === id));
  const spent = all.reduce((sum, run) => sum + run.usage.cost, 0);
  const text = [
    "# Results", "",
    `PlanDL ${plandl}, prompt ${prompt}. Made by \`npm run report\` from [runs.jsonl](runs.jsonl), which has every answer. [METHOD.md](../METHOD.md) says what the columns mean.`, "",
    ...cases.flatMap((entry) => {
      const failed = failures(all, entry, MODELS);
      return [`## ${entry.id}`, "", table(all, entry, MODELS), "", ...(failed ? ["No result, because the calls failed:", "", failed, ""] : [])];
    }),
    `${all.filter((run) => !run.failure).length} finished runs, $${spent.toFixed(2)} in all with the failed ones.`, ""
  ].join("\n");
  writeFileSync(join(results, "README.md"), text);
  // The README's table stands between two marks.
  const hardest = CASES.find(({ id }) => id === HOUSE)!;
  const readme = join(results, "..", "README.md");
  const [before, after] = readFileSync(readme, "utf8").split(/(?<=<!-- results -->\n)[^]*(?=<!-- end of results -->)/) as [string, string];
  if (all.some((run) => run.case === HOUSE && !run.failure)) writeFileSync(readme, `${before}${summary(all, hardest, MODELS)}\n${after}`);
  // What each model made of the published picture, its best run, beside the right plan.
  const drawings = join(results, "drawings");
  mkdirSync(drawings, { recursive: true });
  const truth = truthOf(hardest);
  const best = MODELS.flatMap((model) => {
    const [run] = all.filter((one) => one.model === model.id && one.case === HOUSE && one.score).sort((p, q) => q.score!.total - p.score!.total);
    return run ? [{ model, run }] : [];
  }).sort((p, q) => q.run.score!.total - p.run.score!.total || q.run.score!.uncapped - p.run.score!.uncapped);
  writeFileSync(join(drawings, "right-plan.svg"), marked(truth, []));
  for (const { model, run } of best) if (run.ok) writeFileSync(join(drawings, fileOf(model)), marked(run.source!, issuesOf(run.source!, truth)));
  writeFileSync(join(results, "plans.md"), gallery(best, truth));
  console.log(text);
}

if (values.list) for (const { id, price } of MODELS) console.log(`${id}  $${price[0]} in, $${price[1]} out`);
else if (values.prompt) console.log(importPrompt());
else {
  if (!values.report) await bench();
  report();
}
