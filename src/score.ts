// Scores an imported plan against the plan the image was drawn from. Names are never compared: rooms are matched by
// where they lie once both plans are fitted to the same outline, so "Bath" for "Bathroom" costs nothing and a room in
// the wrong place does.
import type { ResolvedPlan, ResolvedRoom } from "@plandl/core";
import { misplacedIn } from "./misplaced.ts";
import { compile } from "./plan.ts";

const GRID = 160;
const OUTSIDE = "OUTSIDE";

/** A piece this close to its true place, in mm, is where it should be; from FAR on it is somewhere else. */
const NEAR = 300;
const FAR = 1000;

interface Piece {
  type: string;
  /** Its centre, from the left and the bottom of the rooms' bounding box, as a share of its sides. */
  x: number;
  y: number;
  /** It overlaps another piece or stands in a door's swing, by the checker. */
  clash: boolean;
}

interface Shape {
  /** One entry per room, MERGE members together. */
  rooms: Array<{ id: string; types: string[]; area: number; furniture: Piece[] }>;
  /** Room index at each sample point over the rooms' bounding box, -1 for none; row 0 is the top. */
  cells: Int16Array;
  width: number;
  height: number;
  /** "a|b" room indices (or OUTSIDE), one per door or opening. */
  links: string[];
  /** "room side", one per window. */
  windows: string[];
}

export interface Score {
  valid: boolean;
  /** 0 to 100; 0 for a plan that does not compile. */
  total: number;
  /** The total as it would be without CAP. */
  uncapped: number;
  rooms: { truth: number; found: number; matched: number; f1: number };
  /** Mean overlap (IoU) of each true room with the room matched to it, 0 for a missed one. */
  overlap: number;
  adjacency: number;
  links: number;
  windows: number;
  types: number;
  /** Each piece counts half for its kind and room, half for where it stands; one that clashes has no place. F1. */
  furniture: number;
  /** Pieces that overlap another, stand in a door's swing or block a doorway. */
  clashes: number;
  /** Mean relative error of matched rooms' areas, as written. */
  areaError: number;
  /** The worse of the outline's width and height errors, relative. */
  outlineError: number;
}

function contains(room: ResolvedRoom, x: number, y: number): boolean {
  const { minX, maxX, minY, maxY } = room.bounds;
  if (x < minX || x >= maxX || y < minY || y >= maxY) return false;
  if (!room.half) return true;
  const u = (x - minX) / (maxX - minX);
  const v = (y - minY) / (maxY - minY);
  if (room.half === "BOTTOM_LEFT") return u + v <= 1;
  if (room.half === "TOP_RIGHT") return u + v > 1;
  if (room.half === "TOP_LEFT") return v >= u;
  return v < u;
}

export function shapeOf(plan: ResolvedPlan, clashing: ReadonlySet<number> = new Set()): Shape {
  const index = new Map<string, number>();
  const rooms: Shape["rooms"] = [];
  for (const room of plan.rooms) {
    let at = index.get(room.compound);
    if (at === undefined) {
      at = rooms.length;
      rooms.push({ id: room.compound, types: [], area: 0, furniture: [] });
      index.set(room.compound, at);
    }
    if (room.roomType) rooms[at]!.types.push(room.roomType);
  }
  const byName = (name: string): number | undefined => {
    const room = plan.rooms.find((candidate) => candidate.name === name);
    return room ? index.get(room.compound) : undefined;
  };
  const minX = Math.min(...plan.rooms.map((room) => room.bounds.minX));
  const maxX = Math.max(...plan.rooms.map((room) => room.bounds.maxX));
  const minY = Math.min(...plan.rooms.map((room) => room.bounds.minY));
  const maxY = Math.max(...plan.rooms.map((room) => room.bounds.maxY));
  const width = maxX - minX;
  const height = maxY - minY;
  const cells = new Int16Array(GRID * GRID).fill(-1);
  for (let row = 0; row < GRID; row++) {
    for (let column = 0; column < GRID; column++) {
      const x = minX + ((column + 0.5) / GRID) * width;
      const y = maxY - ((row + 0.5) / GRID) * height;
      const room = plan.rooms.find((candidate) => contains(candidate, x, y));
      if (room) cells[row * GRID + column] = index.get(room.compound)!;
    }
  }
  for (const cell of cells) if (cell >= 0) rooms[cell]!.area += (width * height) / (GRID * GRID);
  const links = plan.connections.flatMap((connection) => {
    const ends = connection.rooms.map((name) => (name === OUTSIDE || plan.terraces.some((terrace) => terrace.name === name) ? OUTSIDE : byName(name)));
    return ends.some((end) => end === undefined) ? [] : [ends.map(String).sort().join("|")];
  });
  const seen = new Set<number>();
  const windows = plan.openings.flatMap((opening) => {
    if (opening.type !== "WINDOW" || seen.has(opening.location.line)) return [];
    seen.add(opening.location.line);
    const room = byName(opening.room);
    return room === undefined ? [] : [`${room} ${opening.side}`];
  });
  for (const piece of plan.furniture) {
    const room = byName(piece.room);
    if (room === undefined) continue;
    const middle = (values: number[]): number => (Math.min(...values) + Math.max(...values)) / 2;
    rooms[room]!.furniture.push({
      type: piece.type,
      x: (middle(piece.footprint.map((point) => point.x)) - minX) / width,
      y: (middle(piece.footprint.map((point) => point.y)) - minY) / height,
      clash: clashing.has(piece.location.line)
    });
  }
  return { rooms, cells, width, height, links, windows };
}

/** The shape with two rooms read as one: for spaces a drawing leaves wide open to each other. */
function joined(shape: Shape, keep: string, gone: string): Shape {
  const into = shape.rooms.findIndex((room) => room.id === keep);
  const from = shape.rooms.findIndex((room) => room.id === gone);
  if (into < 0 || from < 0) throw new Error(`No rooms ${keep} and ${gone} to join`);
  const at = (index: number): number => {
    const target = index === from ? into : index;
    return target > from ? target - 1 : target;
  };
  const end = (key: string): string => (key === OUTSIDE ? key : String(at(Number(key))));
  const [a, b] = [shape.rooms[into]!, shape.rooms[from]!];
  return {
    ...shape,
    rooms: shape.rooms.map((room) => (room === a ? { id: a.id, types: [...a.types, ...b.types], area: a.area + b.area, furniture: [...a.furniture, ...b.furniture] } : room)).filter((room) => room !== b),
    cells: shape.cells.map((cell) => (cell < 0 ? cell : at(cell))),
    links: shape.links.map((link) => link.split("|").map(end).sort()).filter(([p, q]) => p !== q).map((ends) => ends.join("|")),
    windows: shape.windows.map((window) => {
      const [room, side] = window.split(" ");
      return `${end(room!)} ${side}`;
    })
  };
}

/** The F1 score of two bags of strings. */
function bagF1(truth: string[], found: string[]): number {
  if (truth.length === 0 && found.length === 0) return 1;
  const left = new Map<string, number>();
  for (const item of truth) left.set(item, (left.get(item) ?? 0) + 1);
  let hits = 0;
  for (const item of found) {
    const count = left.get(item) ?? 0;
    if (count > 0) {
      hits++;
      left.set(item, count - 1);
    }
  }
  return (2 * hits) / (truth.length + found.length);
}

/**
 * How well the furniture matches, 0 to 1. Within each pair of matched rooms, pieces of one kind are paired nearest
 * first. `rooms` gives the found room for a true one.
 */
function furnitureScore(truth: Shape, found: Shape, rooms: Map<number, number>): number {
  const count = (shape: Shape): number => shape.rooms.reduce((sum, room) => sum + room.furniture.length, 0);
  const all = count(truth) + count(found);
  if (all === 0) return 1;
  let credit = 0;
  truth.rooms.forEach((room, at) => {
    const other = rooms.get(at);
    if (other === undefined) return;
    const near = room.furniture.flatMap((a) => found.rooms[other]!.furniture.filter((b) => b.type === a.type)
      .map((b) => ({ a, b, away: Math.hypot((a.x - b.x) * truth.width, (a.y - b.y) * truth.height) }))).sort((p, q) => p.away - q.away);
    const taken = new Set<Piece>();
    for (const { a, b, away } of near) {
      if (taken.has(a) || taken.has(b)) continue;
      taken.add(a).add(b);
      credit += 0.5 + (b.clash ? 0 : 0.5 * Math.min(1, Math.max(0, (FAR - away) / (FAR - NEAR))));
    }
  });
  return (2 * credit) / all;
}

function adjacent(cells: Int16Array): Set<string> {
  const touching = new Map<string, number>();
  const note = (a: number, b: number): void => {
    if (a === b || a < 0 || b < 0) return;
    const key = [a, b].sort((p, q) => p - q).join("|");
    touching.set(key, (touching.get(key) ?? 0) + 1);
  };
  for (let row = 0; row < GRID; row++) {
    for (let column = 0; column < GRID; column++) {
      const here = cells[row * GRID + column]!;
      if (column + 1 < GRID) note(here, cells[row * GRID + column + 1]!);
      if (row + 1 < GRID) note(here, cells[(row + 1) * GRID + column]!);
    }
  }
  // Rooms that only meet at a corner, or along a sliver, are not neighbours.
  return new Set([...touching].filter(([, length]) => length >= GRID * 0.04).map(([key]) => key));
}

/**
 * The most a plan can score with furniture on other furniture, in a door's swing or across a doorway: however well the
 * rest is read, someone has to put it right before the plan can be used.
 */
export const CAP = 80;

const none = (truth: number): Score => ({
  valid: false, total: 0, uncapped: 0, rooms: { truth, found: 0, matched: 0, f1: 0 }, overlap: 0, adjacency: 0, links: 0, windows: 0,
  types: 0, furniture: 0, clashes: 0, areaError: 1, outlineError: 1
});

export interface ScoreOptions {
  /**
   * False for an image that shows no sizes at all: the import is then fitted to the true width first, as the editor
   * does when the person gives one known length.
   */
  scaled: boolean;
  /** Pairs of true rooms with nothing between them: reading each pair as one room is as right as reading it as two. */
  open?: Array<[string, string]>;
  /** Other types that are as right for a true room, where the drawing does not say. */
  types?: Record<string, string[]>;
}

/** Scores `source` against `truthSource`, by whichever right reading of the drawing it comes closest to. */
export function score(source: string, truthSource: string, options: ScoreOptions): Score {
  const written = shapeOf(compile(truthSource).plan);
  for (const room of written.rooms) room.types.push(...(options.types?.[room.id] ?? []));
  const readings = (options.open ?? []).reduce((shapes, [keep, gone]) => [...shapes, ...shapes.map((shape) => joined(shape, keep, gone))], [written]);
  return readings.map((truth) => against(truth, source, options.scaled)).reduce((best, next) => (next.uncapped > best.uncapped ? next : best));
}

function against(truth: Shape, source: string, scaled: boolean): Score {
  const compiled = compile(source);
  if (!compiled.ok || compiled.plan.rooms.length === 0) return none(truth.rooms.length);
  const clashing = new Set(misplacedIn(compiled).map(({ location }) => location.line));
  const found = shapeOf(compiled.plan, clashing);

  const overlap = truth.rooms.map(() => found.rooms.map(() => 0));
  const truthSize = truth.rooms.map(() => 0);
  const foundSize = found.rooms.map(() => 0);
  for (let at = 0; at < truth.cells.length; at++) {
    const a = truth.cells[at]!;
    const b = found.cells[at]!;
    if (a >= 0) truthSize[a]!++;
    if (b >= 0) foundSize[b]!++;
    if (a >= 0 && b >= 0) overlap[a]![b]!++;
  }
  const pairs = truth.rooms.flatMap((_, a) => found.rooms.map((__, b) => {
    const both = overlap[a]![b]!;
    return { a, b, iou: both / (truthSize[a]! + foundSize[b]! - both || 1) };
  })).sort((p, q) => q.iou - p.iou);
  const toTruth = new Map<number, { a: number; iou: number }>();
  const taken = new Set<number>();
  for (const pair of pairs) {
    if (pair.iou < 0.3 || taken.has(pair.a) || toTruth.has(pair.b)) continue;
    taken.add(pair.a);
    toTruth.set(pair.b, pair);
  }
  const matches = [...toTruth].map(([b, { a, iou }]) => ({ a, b, iou }));
  const rename = (key: string): string => key === OUTSIDE ? key : String(toTruth.get(Number(key))?.a ?? `x${key}`);
  const renamePair = (key: string): string => key.split("|").map(rename).sort().join("|");
  const sorted = (key: string): string => key.split("|").sort().join("|");

  const widthScale = scaled ? 1 : truth.width / found.width;
  const areaScale = widthScale * widthScale;
  const areaErrors = matches.map(({ a, b }) => Math.abs((found.rooms[b]!.area * areaScale) / truth.rooms[a]!.area - 1));
  const areaError = areaErrors.length > 0 ? areaErrors.reduce((sum, value) => sum + value, 0) / areaErrors.length : 1;
  const outlineError = Math.max(Math.abs((found.width * widthScale) / truth.width - 1), Math.abs((found.height * widthScale) / truth.height - 1));

  const result: Score = {
    valid: true,
    total: 0,
    uncapped: 0,
    rooms: { truth: truth.rooms.length, found: found.rooms.length, matched: matches.length, f1: (2 * matches.length) / (truth.rooms.length + found.rooms.length) },
    overlap: matches.reduce((sum, match) => sum + match.iou, 0) / Math.max(truth.rooms.length, found.rooms.length),
    adjacency: bagF1([...adjacent(truth.cells)].map(sorted), [...adjacent(found.cells)].map(renamePair)),
    links: bagF1(truth.links, found.links.map(renamePair)),
    windows: bagF1(truth.windows, found.windows.map((window) => {
      const [room, side] = window.split(" ");
      return `${rename(room!)} ${side}`;
    })),
    types: matches.filter(({ a, b }) => found.rooms[b]!.types.some((type) => truth.rooms[a]!.types.includes(type))).length / truth.rooms.length,
    furniture: furnitureScore(truth, found, new Map(matches.map(({ a, b }) => [a, b]))),
    clashes: clashing.size,
    areaError,
    outlineError
  };
  const size = Math.max(0, 1 - areaError / 0.25) * 0.5 + Math.max(0, 1 - outlineError / 0.15) * 0.5;
  result.uncapped = 20 * result.overlap + 5 * result.adjacency + 20 * result.links + 10 * result.windows + 10 * result.types + 10 * size + 25 * result.furniture;
  result.total = result.clashes > 0 ? Math.min(CAP, result.uncapped) : result.uncapped;
  return result;
}
