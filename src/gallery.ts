// Draws each model's plan with its issues in red, and lists them: results/plans.md and results/drawings.
import { renderSvg } from "@plandl/svg";
import type { Diagnostic } from "@plandl/core";
import type { Model } from "./models.ts";
import { misplacedIn } from "./misplaced.ts";
import { compile } from "./plan.ts";
import type { Compiled } from "./plan.ts";
import type { Run } from "./report.ts";

/** What a finding is about: a kind of furniture, a type of room, a door. */
function subjectOf({ plan }: Compiled, { location }: Diagnostic): string {
  const here = <T extends { location: { line: number } }>(all: T[]): T | undefined => all.find((one) => one.location.line === location?.line);
  return here(plan.furniture)?.type ?? here(plan.openings)?.type ?? here(plan.rooms)?.type ?? "";
}

/**
 * What PlanDL's checker finds in a plan and not in the right one, in the order of the plan's lines. What the checker says
 * of the right plan too, about the same kind of piece, says nothing about the model. A grid line
 * that nothing uses and an overall size that differs from the grid's have no spot in a drawing, and a wardrobe that stops short of a wall does so by less than 15 cm,
 * which the score counts as in its place. Every piece that score.ts counts as misplaced is here.
 */
export function issuesOf(source: string, truthSource: string): Diagnostic[] {
  const compiled = compile(source);
  const truth = compile(truthSource);
  const usual = new Set(truth.warnings.map((warning) => `${warning.code} ${subjectOf(truth, warning)}`));
  const unseen = new Set(["UNUSED_GRID_LINE", "INFER_MISMATCH", "WARDROBE_WALL_GAP"]);
  const found = compiled.warnings.filter((warning) => !unseen.has(warning.code) && !usual.has(`${warning.code} ${subjectOf(compiled, warning)}`));
  const said = new Set(found.filter(({ code }) => code.startsWith("FURNITURE_")).map(({ location }) => location?.line));
  const blocking = misplacedIn(compiled).filter(({ location }) => !said.has(location.line)).map(({ message, location }): Diagnostic => {
    const piece = compiled.plan.furniture.find((one) => one.location.line === location.line)!;
    return { code: "DOORWAY_BLOCKED", message, severity: "warning", location: piece.location, place: { outlines: [piece.footprint] } };
  });
  return [...found, ...blocking].sort((a, b) => (a.location?.line ?? 0) - (b.location?.line ?? 0));
}

/** The plan as SVG, its issues in red and numbered as in the list. */
export const marked = (source: string, issues: Diagnostic[]): string => renderSvg(compile(source).plan, { labels: false, units: "metric", issues });

export const fileOf = (model: Model): string => `${model.id.split("/")[1]!}.svg`;

/** The page with every model's plan, best first. `runs` has one run a model. */
export function gallery(runs: Array<{ model: Model; run: Run }>, truthSource: string): string {
  return [
    "# Every model's plan", "",
    "Made by `npm run report`, best score first. Rooms, walls, doors and furniture are the model's; PlanDL only draws them.", "",
    "**Red is what PlanDL's checker finds wrong in the plan itself**, such as furniture on other furniture or a room without a door.",
    "It finds nothing wrong in the right plan. Left out are wardrobes a few centimetres short of a wall, and what has no",
    "spot in a drawing: unused grid lines, and an overall size that differs from the grid's. The checker has not seen the",
    "picture, so a missing window or a room in the wrong place is not red: compare with the right plan.", "",
    "## The right plan", "", "![The right plan](drawings/right-plan.svg)", "",
    ...runs.flatMap(({ model, run }) => {
      const capped = run.score!.total < run.score!.uncapped ? ` (${run.score!.uncapped.toFixed(1)} without the cap)` : "";
      const title = `## ${model.name}: ${run.score!.total.toFixed(1)}${capped}`;
      if (!run.source) return [title, "", "The model wrote no plan.", ""];
      if (!run.ok) return [title, "", "PlanDL refused the plan and can't draw it. What was still wrong after the last round:", "", ...compile(run.source).errors.map(({ message }) => `- ${message}`), ""];
      const issues = issuesOf(run.source, truthSource);
      return [title, "", `![${model.name}'s plan](drawings/${fileOf(model)})`, "", ...(issues.length > 0 ? issues.map(({ message }, at) => `${at + 1}. ${message}`) : ["Nothing in red."]), ""];
    })
  ].join("\n");
}
