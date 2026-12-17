import { parsePlan, resolvePlan } from "@plandl/core";
import type { Diagnostic, ResolvedPlan } from "@plandl/core";

export interface Compiled {
  source: string;
  plan: ResolvedPlan;
  errors: Diagnostic[];
  warnings: Diagnostic[];
  ok: boolean;
}

/** Parses, resolves and checks a plan with PlanDL. */
export function compile(source: string): Compiled {
  const parsed = parsePlan(source);
  const plan = resolvePlan(parsed.document, parsed.diagnostics);
  const errors = plan.diagnostics.filter((diagnostic) => diagnostic.severity === "error");
  const warnings = plan.diagnostics.filter((diagnostic) => diagnostic.severity === "warning");
  return { source, plan, errors, warnings, ok: errors.length === 0 && plan.grid !== undefined };
}
