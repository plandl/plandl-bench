// Furniture that a plan read from a picture most likely has in the wrong place: pieces on top of each other, in a
// door's swing, or across a doorway. The loop asks the model to look at these again, and the score (score.ts)
// gives them no credit for where they stand.
import type { FurnitureType, Point, ResolvedFurniture, ResolvedOpening, ResolvedPlan } from "@plandl/core";
import type { Compiled } from "./plan.ts";

/**
 * The checker's warnings that say a piece was read wrongly, not that the house is badly designed. None of the
 * benchmark's right plans has one of these.
 */
const CODES: ReadonlySet<string> = new Set(["FURNITURE_OVERLAP", "FURNITURE_IN_DOOR_SWING"]);

/** Furniture this close in front of a doorway leaves no room to step past it, mm. */
const CLOSE = 600;
/** A doorway is blocked when the widest gap left in front of it is under this, mm, and under half its width. */
const WAY_THROUGH = 600;
/** The least share of a doorway's width a piece takes to count as one of those that block it. */
const SHARE = 0.15;

/** These take no floor, or are driven out of the way. */
const NO_OBSTACLE: ReadonlySet<FurnitureType> = new Set(["MIRROR", "WALL_CABINET", "HOOD", "CAR"]);

export interface Misplaced {
  message: string;
  location: { line: number };
}

/** Each misplaced piece once, with everything that is wrong with where it stands. */
export function misplacedIn(compiled: Compiled): Misplaced[] {
  const found = new Map<number, string[]>();
  const say = (line: number, message: string): void => void found.set(line, [...(found.get(line) ?? []), message]);
  const swings = new Set<number>();
  for (const { code, message, location } of compiled.warnings) {
    if (!CODES.has(code) || !location) continue;
    if (code === "FURNITURE_IN_DOOR_SWING") swings.add(location.line);
    say(location.line, message);
  }
  for (const opening of compiled.plan.openings) {
    if (opening.type === "WINDOW" || opening.inferred) continue;
    const what = `the ${opening.type.toLowerCase()} on ${opening.wall} (OFFSET ${Math.round(opening.offset)}mm, WIDTH ${Math.round(opening.width)}mm)`;
    for (const side of [1, -1] as const) {
      const pieces = blocking(compiled.plan, opening, side);
      for (const piece of pieces) {
        // In the door's swing, it has been said already.
        if (swings.has(piece.location.line)) continue;
        const others = pieces.filter((other) => other !== piece).map((other) => `${other.type} on ${other.wall}`);
        say(piece.location.line, `${piece.type} on ${piece.wall} (OFFSET ${Math.round(piece.offset)}mm, WIDTH ${Math.round(piece.width)}mm) stands right in front of ${what}${others.length > 0 ? `, with ${others.join(" and ")}` : ""}, so nobody can walk through. Either the furniture or the ${opening.type.toLowerCase()} is in the wrong place.`);
      }
    }
  }
  return [...found].map(([line, messages]) => ({ message: messages.join(" "), location: { line } }));
}

const INTO: Record<string, Point> = { TOP: { x: 0, y: -1 }, BOTTOM: { x: 0, y: 1 }, LEFT: { x: 1, y: 0 }, RIGHT: { x: -1, y: 0 } };

const OPPOSITE: Record<string, string> = { TOP: "BOTTOM", BOTTOM: "TOP", LEFT: "RIGHT", RIGHT: "LEFT" };

/**
 * The furniture that together blocks a doorway on one side: 1 is the named room's, -1 the other. The floor is measured
 * from the wall's face, not taken from the opening's clearance, which CLEARANCE=0 in the plan leaves empty.
 */
function blocking(plan: ResolvedPlan, opening: ResolvedOpening, side: 1 | -1): ResolvedFurniture[] {
  const { start, end } = opening;
  const width = Math.hypot(end.x - start.x, end.y - start.y);
  const into = opening.normal ?? INTO[opening.side]!;
  const face = side === 1 ? opening.faces.inside : opening.faces.outside;
  const along = { x: (end.x - start.x) / width, y: (end.y - start.y) / width };
  const at = ({ x, y }: Point): [number, number] => [
    (x - start.x) * along.x + (y - start.y) * along.y,
    ((x - start.x) * into.x + (y - start.y) * into.y) * side - face
  ];
  const step = face + 1;
  const threshold = { x: (start.x + end.x) / 2 + into.x * side * step, y: (start.y + end.y) / 2 + into.y * side * step };
  const spaces = [...plan.rooms, ...plan.terraces].filter(({ storey }) => storey === opening.storey);
  const space = spaces.find(({ bounds }) => threshold.x >= bounds.minX && threshold.x <= bounds.maxX && threshold.y >= bounds.minY && threshold.y <= bounds.maxY);
  const compoundOf = (name: string): string | undefined => spaces.find((candidate) => candidate.name === name)?.compound;
  // A cupboard with this one way in is filled from its back wall: its rails and shelves are reached from the doorway.
  const ways = plan.connections.filter(({ storey, rooms }) => storey === opening.storey && rooms.some((name) => compoundOf(name) === space?.compound));
  const back = side === 1 ? OPPOSITE[opening.side] : opening.side;
  const taken = plan.furniture.flatMap((piece) => {
    if (NO_OBSTACLE.has(piece.type) || piece.storey !== opening.storey) return [];
    // Behind the next wall, it is not in the way.
    if (space && compoundOf(piece.room) !== space.compound) return [];
    if (space && ways.length === 1 && piece.side === back) return [];
    const reach = within(piece.footprint.map(at), width, CLOSE).map(([x]) => x);
    const low = Math.min(...reach);
    const high = Math.max(...reach);
    return high - low >= width * SHARE ? [{ piece, low, high }] : [];
  }).sort((a, b) => a.low - b.low);
  let clear = 0;
  let reached = 0;
  for (const { low, high } of taken) {
    clear = Math.max(clear, low - reached);
    reached = Math.max(reached, high);
  }
  clear = Math.max(clear, width - reached);
  return clear < Math.min(WAY_THROUGH, width / 2) ? taken.map(({ piece }) => piece) : [];
}

/** The corners of the part of a shape inside the rectangle from 0 to `width` and from 0 to `depth`. */
function within(shape: Array<[number, number]>, width: number, depth: number): Array<[number, number]> {
  const edges: Array<(point: [number, number]) => number> = [([x]) => x, ([x]) => width - x, ([, y]) => y, ([, y]) => depth - y];
  return edges.reduce((points, inside) => points.flatMap((point, index) => {
    const before = points.at(index - 1)!;
    const a = inside(before);
    const b = inside(point);
    const crossing: Array<[number, number]> = (a > 0) !== (b > 0)
      ? [[before[0] + ((point[0] - before[0]) * a) / (a - b), before[1] + ((point[1] - before[1]) * a) / (a - b)]]
      : [];
    return b > 0 ? [...crossing, point] : crossing;
  }), shape);
}
