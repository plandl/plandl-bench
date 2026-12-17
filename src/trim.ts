// Leaves out the lines of a plan that PlanDL's checker refuses, when the plan stands without them: a piece that will
// not fit, a door whose place is taken. Used on what is left after the last round.
import { compile } from "./plan.ts";

/** Lines a plan can lose and still be the same building. */
export const EXPENDABLE = /^\s*(?!VERSION|GRID|ROOM|TERRACE|STOREY|STAIR|VOID|PLOT|PLAN|DEFAULT|BEARING|ROOF|#)[A-Z_]+\b/;

export function withoutBadLines(source: string): { source: string; dropped: string[] } | undefined {
  let lines = source.split("\n");
  const dropped: string[] = [];
  // One bad line can hide another, so check again after each pass.
  for (let pass = 0; pass < 12; pass++) {
    const compiled = compile(lines.join("\n"));
    if (compiled.ok) return { source: lines.join("\n"), dropped };
    const bad = compiled.errors.flatMap((error) => (error.location ? [error.location.line] : []));
    const out = new Set(bad.filter((line) => EXPENDABLE.test(lines[line - 1] ?? "")));
    if (out.size === 0) return undefined;
    dropped.push(...[...out].sort((a, b) => a - b).map((line) => lines[line - 1]!.trim()));
    lines = lines.filter((_, at) => !out.has(at + 1));
  }
  return undefined;
}
