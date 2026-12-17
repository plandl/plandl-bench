// The benchmark's pictures, all drawn here from PlanDL plans, so anyone can run them and the true rooms are known exactly.
// HOUSE is the one the published table is made with. The others (plans/drawn/) are smaller homes in other styles.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { renderSvg } from "@plandl/svg";
import { renderPng } from "@plandl/svg/png";
import { compile } from "./plan.ts";
import { drawHouse, drawPlan } from "./draw.ts";
import type { DrawOptions } from "./draw.ts";
import type { ScoreOptions } from "./score.ts";

export interface Case extends ScoreOptions {
  id: string;
  plan: string;
  draw: { kind: "house" } | { kind: "plandl"; grid: boolean; labels: boolean } | ({ kind: "own" } & DrawOptions);
  /** In pixels. */
  width: number;
  /** What happened to the picture after it was drawn. */
  wear?: "scan" | "photo" | "lowres";
}

const flat = "plans/drawn/two-bedroom-flat.plandl";
const house = "plans/drawn/three-bedroom-house.plandl";
const headline = "plans/drawn/headline-house.plandl";
const studio = "plans/drawn/studio-loft.plandl";
const bungalow = "plans/drawn/l-bungalow.plandl";
const garden = "plans/drawn/garden-flat.plandl";

/** An open living room with a kitchen in it may be written as any of these. */
const DAY = ["LIVING", "KITCHEN", "DINING"];

export const HOUSE = "house";

export const CASES: Case[] = [
  {
    id: HOUSE, plan: "plans/house.plandl", scaled: true, width: 1600, draw: { kind: "house" },
    types: { Living: DAY, Dressing: ["STORAGE"], Storage: ["UTILITY"], Pantry: ["UTILITY"], Sauna: ["STORAGE", "UTILITY"] }
  },
  { id: "flat-plandl", plan: flat, scaled: true, width: 1400, draw: { kind: "plandl", grid: true, labels: true } },
  { id: "house-areas", plan: house, scaled: true, width: 1400, draw: { kind: "plandl", grid: false, labels: true } },
  { id: "headline-unlabelled", plan: headline, scaled: false, width: 1200, draw: { kind: "plandl", grid: false, labels: false } },
  { id: "studio-listing", plan: studio, scaled: true, width: 1200, draw: { kind: "own", style: "listing", units: "metric", sizes: true } },
  { id: "garden-feet", plan: garden, scaled: true, width: 1400, draw: { kind: "own", style: "listing", units: "us", sizes: true } },
  { id: "bungalow-blueprint", plan: bungalow, scaled: true, width: 1400, draw: { kind: "own", style: "outline", units: "metric", sizes: true } },
  { id: "bungalow-scan", plan: bungalow, scaled: true, width: 1400, draw: { kind: "own", style: "listing", units: "metric", sizes: true }, wear: "scan" },
  { id: "flat-photo", plan: flat, scaled: true, width: 1400, draw: { kind: "own", style: "listing", units: "metric", sizes: true }, wear: "photo" },
  { id: "house-listing", plan: house, scaled: true, width: 1600, draw: { kind: "own", style: "listing", units: "metric", sizes: true } },
  { id: "garden-sketch", plan: garden, scaled: false, width: 1200, draw: { kind: "own", style: "sketch", units: "us", sizes: false } },
  { id: "headline-lowres", plan: headline, scaled: true, width: 1400, draw: { kind: "own", style: "listing", units: "metric", sizes: true }, wear: "lowres" },
  { id: "studio-blueprint-photo", plan: studio, scaled: true, width: 1200, draw: { kind: "own", style: "outline", units: "us", sizes: true }, wear: "photo" }
];

const root = join(import.meta.dirname, "..");
const images = join(root, "images");

export const truthOf = (entry: Case): string => readFileSync(join(root, entry.plan), "utf8");

/** PlanDL's own drawing of a plan. */
export function drawingOf(source: string, options: { grid: boolean; labels: boolean }, width: number): Uint8Array {
  return renderPng(renderSvg(compile(source).plan, { ...options, units: "metric" }), { width, systemFonts: false }).png;
}

function worn(png: string, wear: NonNullable<Case["wear"]>, out: string): void {
  const magick = (...args: string[]): void => void execFileSync("magick", [png, "-seed", "11", ...args, out]);
  if (wear === "scan") {
    magick("-background", "white", "-rotate", "1.4", "-colorspace", "Gray", "-blur", "0x0.8", "-attenuate", "0.35", "+noise", "Gaussian", "-level", "4%,92%", "-quality", "45");
  } else if (wear === "lowres") {
    magick("-resize", "520x", "-quality", "55");
  } else {
    // A page on a desk, photographed off centre under a lamp on the left.
    const [w, h] = execFileSync("magick", ["identify", "-format", "%w %h", png], { encoding: "utf8" }).split(" ").map(Number) as [number, number];
    const corners = ([[0, 0, 0.05, 0.07], [w, 0, 0.94, 0.02], [w, h, 0.99, 0.95], [0, h, 0.01, 0.98]] as const).map(([x, y, u, v]) => `${x},${y} ${Math.round(u * w)},${Math.round(v * h)}`).join(" ");
    magick("-virtual-pixel", "background", "-background", "#8a7560", "-distort", "Perspective", corners,
      "(", "-size", `${h}x${w}`, "gradient:#ffffff-#8f8a80", "-rotate", "90", "-resize", `${w}x${h}!`, ")", "-compose", "Multiply", "-composite",
      "-blur", "0x0.9", "-attenuate", "0.15", "+noise", "Gaussian", "-quality", "70");
  }
}

/** A case's picture, drawn into images/ once. */
export function imageOf(entry: Case): { bytes: Uint8Array; mediaType: "image/png" | "image/jpeg" } {
  const { draw } = entry;
  const path = join(images, `${entry.id}.${entry.wear ? "jpg" : "png"}`);
  if (!existsSync(path)) {
    mkdirSync(images, { recursive: true });
    const source = truthOf(entry);
    const { plan } = compile(source);
    const png = draw.kind === "plandl" ? drawingOf(source, draw, entry.width)
      : renderPng(draw.kind === "house" ? drawHouse(plan) : drawPlan(plan, draw), { width: entry.width, systemFonts: false }).png;
    const clean = entry.wear ? join(images, `${entry.id}.clean.png`) : path;
    writeFileSync(clean, png);
    if (entry.wear) worn(clean, entry.wear, path);
  }
  return { bytes: readFileSync(path), mediaType: entry.wear ? "image/jpeg" : "image/png" };
}
