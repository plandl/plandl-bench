// The results table, made from the kept runs.
import type { Case } from "./cases.ts";
import type { Usage } from "./loop.ts";
import type { Model } from "./models.ts";
import type { Score } from "./score.ts";

/** One import, as kept in results/runs.jsonl. */
export interface Run {
  /** The model's id on OpenRouter. */
  model: string;
  case: string;
  /** A short hash of everything the model is told: only runs with the same one compare. */
  prompt: string;
  plandl: string;
  at: string;
  /** Who answered: OpenRouter's hosts, in order, and the exact model each named. */
  served: Array<{ provider: string; model: string; seconds: number }>;
  /** All its calls together. */
  seconds: number;
  usage: Usage;
  rounds: number;
  /** Errors the checker found in each round's answer. */
  errors: number[];
  ok: boolean;
  /** The plan that came out, or the last one for a run without a valid plan. */
  source?: string;
  /** Lines left out of the plan because the checker still refused them after the last round. */
  dropped?: string[];
  /** Why there is no plan: "invalid", "refused" or "not-a-plan", with the model's words. */
  reason?: string;
  message?: string;
  /** The call itself failed, so the run says nothing about the model. It has no score and is run again next time. */
  failure?: string;
  /** The model's answers, round by round. */
  answers: string[];
  score?: Score;
}

const mean = (values: number[]): number => (values.length === 0 ? 0 : values.reduce((sum, value) => sum + value, 0) / values.length);
const percent = (value: number): string => `${Math.round(value * 100)}%`;
const thousands = (value: number): string => `${(value / 1000).toFixed(1)}k`;

/** One row a model, best first. Every number is the mean of the model's finished runs of the case. */
export function table(all: Run[], entry: Case, models: Model[]): string {
  const rows = models.flatMap((model) => {
    const runs = all.filter((run) => run.model === model.id && run.case === entry.id && !run.failure);
    return runs.length > 0 ? [{ model, runs, total: mean(runs.map((run) => run.score!.total)), uncapped: mean(runs.map((run) => run.score!.uncapped)) }] : [];
  }).sort((a, b) => b.total - a.total || b.uncapped - a.uncapped);
  const several = rows.some(({ runs }) => runs.length > 1);
  return [
    `| # | Model | Maker |${several ? " Runs |" : ""} Score | Without the cap | Rooms found | Room overlap | Doors | Windows | Furniture | Misplaced | Errors by round | Time | Output tokens | Cost |`,
    `|---|---|---|${several ? "---|" : ""}---|---|---|---|---|---|---|---|---|---|---|---|`,
    ...rows.map(({ model, runs, total, uncapped }, at) => {
      const of = (pick: (score: Score) => number): number => mean(runs.map((run) => pick(run.score!)));
      const valid = runs.some((run) => run.score!.valid);
      return `| ${[
        at + 1, model.name, model.maker, ...(several ? [runs.length] : []), `**${total.toFixed(1)}**`,
        ...(valid ? [
          uncapped.toFixed(1), `${of((s) => s.rooms.matched).toFixed(0)} of ${runs[0]!.score!.rooms.truth}`, percent(of((s) => s.overlap)), percent(of((s) => s.links)),
          percent(of((s) => s.windows)), percent(of((s) => s.furniture)), of((s) => s.clashes).toFixed(0)
        ] : ["no valid plan", "", "", "", "", "", ""]),
        runs.map((run) => run.errors.join(", ") || (run.reason ?? "")).join("; "),
        `${mean(runs.map((run) => run.seconds)).toFixed(0)} s`, thousands(mean(runs.map((run) => run.usage.output))), `$${mean(runs.map((run) => run.usage.cost)).toFixed(3)}`
      ].join(" | ")} |`;
    })
  ].join("\n");
}

/** The README's shorter table, in the same order. */
export function summary(all: Run[], entry: Case, models: Model[]): string {
  const rows = models.flatMap((model) => {
    const runs = all.filter((run) => run.model === model.id && run.case === entry.id && !run.failure);
    const of = (pick: (score: Score) => number): number => mean(runs.map((run) => pick(run.score!)));
    return runs.length > 0 ? [{ model, runs, of, total: of((s) => s.total), uncapped: of((s) => s.uncapped) }] : [];
  }).sort((a, b) => b.total - a.total || b.uncapped - a.uncapped);
  return [
    "| # | Model | Maker | Score | Without the cap | Doors | Windows | Furniture | Time | Cost |",
    "|---|---|---|---|---|---|---|---|---|---|",
    ...rows.map(({ model, runs, of, total, uncapped }, at) => `| ${[
      at + 1, model.name, model.maker, `**${total.toFixed(1)}**`,
      ...(runs.some((run) => run.score!.valid) ? [uncapped.toFixed(1), percent(of((s) => s.links)), percent(of((s) => s.windows)), percent(of((s) => s.furniture))] : ["no valid plan", "", "", ""]),
      `${mean(runs.map((run) => run.seconds)).toFixed(0)} s`, `$${mean(runs.map((run) => run.usage.cost)).toFixed(2)}`
    ].join(" | ")} |`)
  ].join("\n");
}

/** The models whose calls failed every time, with what the last one said. */
export function failures(all: Run[], entry: Case, models: Model[]): string {
  return models.flatMap((model) => {
    const runs = all.filter((run) => run.model === model.id && run.case === entry.id);
    return runs.length > 0 && runs.every((run) => run.failure) ? [`- ${model.name}: ${runs.at(-1)!.failure!.replace(/\s+/g, " ").slice(0, 200)}`] : [];
  }).join("\n");
}
