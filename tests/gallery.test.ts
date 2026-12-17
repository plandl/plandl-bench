import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { CASES, HOUSE, truthOf } from "../src/cases.ts";
import { issuesOf, marked } from "../src/gallery.ts";
import { misplacedIn } from "../src/misplaced.ts";
import { compile } from "../src/plan.ts";
import type { Run } from "../src/report.ts";

const truth = truthOf(CASES.find(({ id }) => id === HOUSE)!);

test("the right plan has nothing in red", () => {
  assert.deepEqual(issuesOf(truth, truth), []);
});

test("every misplaced piece of every plan is in red", () => {
  const runs = readFileSync(new URL("../results/runs.jsonl", import.meta.url), "utf8").split("\n").filter(Boolean).map((line) => JSON.parse(line) as Run);
  for (const { ok, source, model } of runs) {
    if (!ok || !source) continue;
    const issues = issuesOf(source, truth);
    const lines = new Set(issues.map(({ location }) => location?.line));
    for (const { location } of misplacedIn(compile(source))) assert.ok(lines.has(location.line), `${model} line ${location.line}`);
    assert.ok(issues.every(({ place }) => place), model);
    assert.notEqual(marked(source, issues), issues.length > 0 ? marked(source, []) : "", model);
  }
});
