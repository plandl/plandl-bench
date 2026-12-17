import assert from "node:assert/strict";
import { test } from "node:test";
import { FURNITURE_TYPES } from "@plandl/core";
import { CASES, HOUSE, truthOf } from "../src/cases.ts";
import { compile } from "../src/plan.ts";
import { CAP, score } from "../src/score.ts";

const house = CASES.find((entry) => entry.id === HOUSE)!;
const right = truthOf(house);
const scored = (source: string): ReturnType<typeof score> => score(source, right, house);

test("the right plan of every picture is valid, scores 100 and has no misplaced furniture", () => {
  for (const entry of CASES) {
    const truth = truthOf(entry);
    assert.deepEqual([entry.id, compile(truth).errors], [entry.id, []]);
    const { total, clashes } = score(truth, truth, entry);
    assert.deepEqual([entry.id, Number(total.toFixed(6)), clashes], [entry.id, 100, 0]);
  }
});

test("furniture counts for where it stands, not only for its kind and room", () => {
  const moved = (offset: number): string => right.replace("BED WALL=Bedroom3_RIGHT OFFSET=1500mm", `BED WALL=Bedroom3_RIGHT OFFSET=${offset}mm`);
  assert.equal(scored(moved(1300)).total, scored(right).total);
  const far = scored(moved(800));
  assert.ok(far.furniture < 1 && far.furniture > 0.97);
});

test("a piece on another or in a door's swing has no place, and caps the score", () => {
  const stacked = scored(right.replace("WASHER WALL=Bathroom1_BOTTOM OFFSET=2140mm", "WASHER WALL=Bathroom1_BOTTOM OFFSET=1700mm"));
  assert.ok(stacked.valid && stacked.clashes === 1 && stacked.furniture < 1);
  assert.ok(stacked.uncapped > 99);
  assert.equal(stacked.total, CAP);
});

test("furniture is a quarter of the score, and the cap lifts no plan", () => {
  const bare = right.split("\n").filter((line) => !(FURNITURE_TYPES as readonly string[]).includes(line.split(" ")[0]!)).join("\n");
  const empty = scored(bare);
  assert.deepEqual([empty.furniture, empty.clashes, Number(empty.total.toFixed(6))], [0, 0, 75]);
  const poor = scored(`${bare}\nWASHER WALL=Bathroom1_BOTTOM OFFSET=1000mm WIDTH=600mm\nWASHER WALL=Bathroom1_BOTTOM OFFSET=1100mm WIDTH=600mm\n`);
  assert.ok(poor.valid && poor.clashes > 0 && poor.total === poor.uncapped && poor.total < CAP, String(poor.total));
});

test("no valid plan scores 0", () => {
  assert.equal(scored("").total, 0);
  assert.equal(scored("VERSION 1.0\nGRID LINES_X=[4m] LINES_Y=[4m]\nROOM NAME=A X=[0,3] Y=[0,1]\n").total, 0);
});

test("names do not matter, places do", () => {
  assert.equal(scored(right.replaceAll("Pantry", "Larder")).total, 100);
  assert.ok(scored(right.replace(/^DOOR .*\n/m, "")).total < 99.5);
});
