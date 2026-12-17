// Draws a plan in styles that are not PlanDL's own, so the benchmark does not only test reading PlanDL's renderer:
// "listing" (an estate agent's plan: solid black walls, room names with their sizes), "outline" (hollow walls, overall
// dimensions, no names) and "sketch" (listing, wobbled as if by hand).
import { renderSvg } from "@plandl/svg";
import type { Point, ResolvedOpening, ResolvedPlan, ResolvedWall } from "@plandl/core";

export type Style = "listing" | "outline" | "sketch";
export interface DrawOptions {
  style: Style;
  units: "metric" | "us";
  /** Room sizes in the listing style, overall dimensions in the outline style. */
  sizes: boolean;
}

const feet = (mm: number): string => {
  const inches = Math.round(mm / 25.4);
  return `${Math.floor(inches / 12)}'${inches % 12}"`;
};
const length = (mm: number, units: DrawOptions["units"]): string => (units === "us" ? feet(mm) : `${(mm / 1000).toFixed(2)}m`);

const unit = (from: Point, to: Point): { d: Point; n: Point; size: number } => {
  const size = Math.hypot(to.x - from.x, to.y - from.y) || 1;
  const d = { x: (to.x - from.x) / size, y: (to.y - from.y) / size };
  return { d, n: { x: -d.y, y: d.x }, size };
};

function wallPolygon(wall: ResolvedWall): Point[] {
  const { d, n } = unit(wall.start, wall.end);
  const side = wall.interiorSide === "RIGHT" ? -1 : 1;
  const inner = wall.interiorSide ? wall.inside : wall.thickness / 2;
  const outer = wall.interiorSide ? wall.outside : wall.thickness / 2;
  // Run outer walls on past their ends, so corners close.
  const reach = wall.type === "OUTER" ? wall.outside : wall.thickness / 2;
  const a = { x: wall.start.x - d.x * reach, y: wall.start.y - d.y * reach };
  const b = { x: wall.end.x + d.x * reach, y: wall.end.y + d.y * reach };
  const at = (point: Point, by: number): Point => ({ x: point.x + n.x * side * by, y: point.y + n.y * side * by });
  return [at(a, inner), at(b, inner), at(b, -outer), at(a, -outer)];
}

/** The unit vector from the opening's wall into its named room. */
const intoRoom = (opening: ResolvedOpening): Point => opening.normal ?? { LEFT: { x: 1, y: 0 }, RIGHT: { x: -1, y: 0 }, TOP: { x: 0, y: -1 }, BOTTOM: { x: 0, y: 1 }, DIAGONAL: { x: 0, y: 0 } }[opening.side];

/** Where drawPlan puts the building's outer faces in its picture, as fractions of its size: the truth for FRAME. */
export function frameOf(plan: ResolvedPlan, options: DrawOptions): [number, number, number, number] {
  const points = plan.walls.filter((wall) => wall.type !== "TERRACE").flatMap(wallPolygon);
  const span = (values: number[]): number => Math.max(...values) - Math.min(...values);
  const margin = marginOf(options);
  const x = margin / (span(points.map((point) => point.x)) + 2 * margin);
  const y = margin / (span(points.map((point) => point.y)) + 2 * margin);
  return [x, y, 1 - x, 1 - y];
}

const marginOf = (options: DrawOptions): number => (options.sizes && options.style === "outline" ? 1300 : 600);

export function drawPlan(plan: ResolvedPlan, options: DrawOptions): string {
  const hollow = options.style === "outline";
  const ink = hollow ? "#e8f1ff" : "#111111";
  const paper = hollow ? "#1f4e8c" : "#ffffff";
  const thin = `stroke="${ink}" stroke-width="18" fill="none"`;
  const polygons = plan.walls.filter((wall) => wall.type !== "TERRACE").map(wallPolygon);
  const xs = polygons.flat().map((point) => point.x);
  const ys = polygons.flat().map((point) => point.y);
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const margin = marginOf(options);
  const width = maxX - minX + 2 * margin;
  const height = maxY - minY + 2 * margin;
  const p = (point: Point): string => `${(point.x - minX + margin).toFixed(1)},${(maxY - point.y + margin).toFixed(1)}`;
  const poly = (points: Point[], attributes: string): string => `<polygon points="${points.map(p).join(" ")}" ${attributes}/>`;
  const line = (a: Point, b: Point, attributes = thin): string => {
    const [x1, y1] = p(a).split(",");
    const [x2, y2] = p(b).split(",");
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${attributes}/>`;
  };
  const text = (at: Point, value: string, size: number, extra = ""): string => {
    const [x, y] = p(at).split(",");
    return `<text x="${x}" y="${y}" font-family="Roboto" font-size="${size}" text-anchor="middle" fill="${ink}" ${extra}>${value}</text>`;
  };
  const out: string[] = [];

  for (const piece of plan.furniture) {
    if (!plan.rooms.some((room) => room.name === piece.room)) continue;
    out.push(poly(piece.footprint, `fill="${paper}" stroke="${hollow ? ink : "#555555"}" stroke-width="14"`));
    const [a, b, c, d] = piece.footprint;
    if (!a || !b || !c || !d) continue;
    const mid = { x: (a.x + c.x) / 2, y: (a.y + c.y) / 2 };
    const small = Math.min(Math.hypot(b.x - a.x, b.y - a.y), Math.hypot(c.x - b.x, c.y - b.y));
    const stroke = `stroke="${hollow ? ink : "#555555"}" stroke-width="12" fill="none"`;
    const circle = (at: Point, r: number): string => `<circle cx="${p(at).split(",")[0]}" cy="${p(at).split(",")[1]}" r="${r}" ${stroke}/>`;
    if (piece.type === "SHOWER") out.push(line(a, c, stroke), line(b, d, stroke), circle(mid, 50));
    else if (piece.type === "SINK" || piece.type === "TOILET") out.push(circle(mid, small * 0.32));
    else if (piece.type === "BATHTUB") out.push(`<ellipse cx="${p(mid).split(",")[0]}" cy="${p(mid).split(",")[1]}" rx="${Math.abs(c.x - a.x) * 0.42}" ry="${Math.abs(c.y - a.y) * 0.42}" ${stroke}/>`);
    else if (piece.type === "OVEN") for (const [u, v] of [[0.3, 0.3], [0.7, 0.3], [0.3, 0.7], [0.7, 0.7]] as const) out.push(circle({ x: a.x + (c.x - a.x) * u, y: a.y + (c.y - a.y) * v }, small * 0.14));
    else if (piece.type === "BED") {
      // Two pillows at the wall end: the footprint's first edge lies along the wall.
      const q = (u: number, v: number): Point => ({ x: a.x + (b.x - a.x) * u + (d.x - a.x) * v, y: a.y + (b.y - a.y) * u + (d.y - a.y) * v });
      out.push(poly([q(0.08, 0.05), q(0.46, 0.05), q(0.46, 0.22), q(0.08, 0.22)], stroke), poly([q(0.54, 0.05), q(0.92, 0.05), q(0.92, 0.22), q(0.54, 0.22)], stroke), line(q(0, 0.32), q(1, 0.32), stroke));
    } else if (piece.type === "FRIDGE" || piece.type === "WASHER" || piece.type === "DISHWASHER") out.push(text({ x: mid.x, y: mid.y - 60 }, { FRIDGE: "F", WASHER: "W", DISHWASHER: "DW" }[piece.type], 200));
    else if (piece.type === "WARDROBE") out.push(line({ x: (a.x + d.x) / 2, y: (a.y + d.y) / 2 }, { x: (b.x + c.x) / 2, y: (b.y + c.y) / 2 }, stroke));
    else if (piece.type === "SOFA") out.push(poly([a, b, { x: b.x + (c.x - b.x) * 0.25, y: b.y + (c.y - b.y) * 0.25 }, { x: a.x + (d.x - a.x) * 0.25, y: a.y + (d.y - a.y) * 0.25 }], stroke));
  }

  // Hollow walls are drawn as one outline: every wall stroked, then every wall filled over the strokes inside.
  if (hollow) {
    for (const polygon of polygons) out.push(poly(polygon, `fill="${ink}" stroke="${ink}" stroke-width="36"`));
    for (const polygon of polygons) out.push(poly(polygon, `fill="${paper}" stroke="none"`));
  } else {
    for (const polygon of polygons) out.push(poly(polygon, `fill="${ink}" stroke="none"`));
  }

  const drawn = new Set<number>();
  for (const opening of plan.openings) {
    if (opening.inferredFrom || drawn.has(opening.location.line)) continue;
    drawn.add(opening.location.line);
    const { d } = unit(opening.start, opening.end);
    const into = intoRoom(opening);
    const at = (along: Point, by: number): Point => ({ x: along.x + into.x * by, y: along.y + into.y * by });
    const { inside, outside } = opening.faces;
    out.push(poly([at(opening.start, inside + 25), at(opening.end, inside + 25), at(opening.end, -outside - 25), at(opening.start, -outside - 25)], `fill="${paper}" stroke="none"`));
    out.push(line(at(opening.start, inside), at(opening.start, -outside)), line(at(opening.end, inside), at(opening.end, -outside)));
    if (opening.type === "WINDOW") {
      for (const by of [inside, (inside - outside) / 2, -outside]) out.push(line(at(opening.start, by), at(opening.end, by)));
    } else if (opening.type === "DOOR" && !opening.overhead) {
      const inward = opening.swing !== "OUTWARD";
      const open = inward ? into : { x: -into.x, y: -into.y };
      const face = inward ? inside : outside;
      // HINGE is seen from inside the named room: its left hand when facing the wall.
      const left = { x: into.y, y: -into.x };
      const startIsLeft = (opening.start.x - opening.end.x) * left.x + (opening.start.y - opening.end.y) * left.y > 0;
      const hingeAtStart = (opening.hinge === "RIGHT") !== startIsLeft;
      const jamb = hingeAtStart ? opening.start : opening.end;
      const far = hingeAtStart ? opening.end : opening.start;
      const hinge = { x: jamb.x + open.x * face, y: jamb.y + open.y * face };
      const shut = { x: far.x + open.x * face, y: far.y + open.y * face };
      const tip = { x: hinge.x + open.x * opening.width, y: hinge.y + open.y * opening.width };
      const cross = (tip.x - hinge.x) * (shut.y - hinge.y) - (tip.y - hinge.y) * (shut.x - hinge.x);
      out.push(line(hinge, tip, `stroke="${ink}" stroke-width="30"`));
      out.push(`<path d="M ${p(tip)} A ${opening.width} ${opening.width} 0 0 ${cross > 0 ? 0 : 1} ${p(shut)}" ${thin}/>`);
    }
    void d;
  }

  if (!hollow) {
    const compounds = new Map<string, typeof plan.rooms>();
    for (const room of plan.rooms) compounds.set(room.compound, [...(compounds.get(room.compound) ?? []), room]);
    for (const [name, members] of compounds) {
      const root = members.reduce((best, room) => ((room.bounds.maxX - room.bounds.minX) * (room.bounds.maxY - room.bounds.minY) > (best.bounds.maxX - best.bounds.minX) * (best.bounds.maxY - best.bounds.minY) ? room : best));
      const { minX: x0, maxX: x1, minY: y0, maxY: y1 } = root.bounds;
      const at = { x: (x0 + x1) / 2, y: (y0 + y1) / 2 };
      const title = (root.label ?? name).replace(/([a-z])([A-Z0-9])/g, "$1 $2").toUpperCase();
      const size = Math.min(260, ((x1 - x0) * 1.5) / title.length);
      const halo = `stroke="${paper}" stroke-width="60" paint-order="stroke"`;
      out.push(text(at, title, size, `font-weight="bold" ${halo}`));
      if (options.sizes && root.innerDimensions) {
        const [w, h] = root.innerDimensions;
        out.push(text({ x: at.x, y: at.y - size * 1.15 }, `${length(w, options.units)} x ${length(h, options.units)}`, size * 0.8, halo));
      }
    }
  } else if (options.sizes) {
    const tick = (point: Point): string => line({ x: point.x - 80, y: point.y - 80 }, { x: point.x + 80, y: point.y + 80 });
    const top = maxY + 600;
    const left = minX - 600;
    out.push(line({ x: minX, y: top }, { x: maxX, y: top }), tick({ x: minX, y: top }), tick({ x: maxX, y: top }), text({ x: (minX + maxX) / 2, y: top + 120 }, length(maxX - minX, options.units), 300));
    out.push(line({ x: left, y: minY }, { x: left, y: maxY }), tick({ x: left, y: minY }), tick({ x: left, y: maxY }));
    const [x, y] = p({ x: left - 120, y: (minY + maxY) / 2 }).split(",");
    out.push(text({ x: left - 120, y: (minY + maxY) / 2 }, length(maxY - minY, options.units), 300, `transform="rotate(-90 ${x} ${y})"`));
  }

  const wobble = options.style === "sketch"
    ? `<filter id="hand" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.0012" numOctaves="2" seed="7" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="150" xChannelSelector="R" yChannelSelector="G"/></filter>`
    : "";
  const group = wobble ? `<g filter="url(#hand)"><rect width="${width}" height="${height}" fill="${paper}"/>${out.join("\n")}</g>` : out.join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${Math.round((1200 * height) / width)}" viewBox="0 0 ${width} ${height}">${wobble}<rect width="${width}" height="${height}" fill="${paper}"/>${group}</svg>`;
}

/**
 * The published picture: PlanDL's own drawing of the house with no room names, only each room's area and the house's
 * overall width and depth. An area stands where it covers the least furniture.
 */
export function drawHouse(plan: ResolvedPlan): string {
  const options = { units: "metric", keepGridSpace: true } as const;
  const svg = renderSvg(plan, { ...options, labels: false });
  // Every floor is a polygon in the plan's millimetres, the first room's first, which says where the plan is on the sheet.
  const first = plan.rooms[0]!.bounds;
  const floor = /<polygon points="([^"]+)" fill="#f7fafc"/.exec(svg)![1]!.split(" ").map((point) => point.split(",").map(Number) as [number, number]);
  const [left, bottom] = [Math.min(...floor.map(([x]) => x)), Math.max(...floor.map(([, y]) => y))];
  if (Math.abs(Math.max(...floor.map(([x]) => x)) - left - (first.maxX - first.minX)) > 1) throw new Error("the first floor drawn is not the first room");
  const sheet = ({ x, y }: Point): Point => ({ x: x - first.minX + left, y: bottom - (y - first.minY) });

  const ink = "#1a202c";
  const size = 300;
  const text = (at: Point, value: string, turn = ""): string =>
    `<text x="${at.x.toFixed(0)}" y="${(at.y + size * 0.36).toFixed(0)}" text-anchor="middle" font-family="Roboto" font-size="${size}" fill="${ink}" ${turn}>${value}</text>`;
  const out: string[] = [];

  const written = [...renderSvg(plan, { ...options, labels: true }).matchAll(/<text[^>]*font-weight="600"[^>]*>([^<]*)<\/text>\s*<text[^>]*>([^<]*m\u00b2)<\/text>/g)];
  const spaces = [...plan.rooms, ...plan.terraces];
  const names = new Set(spaces.map(({ compound }) => compound));
  if (written.length !== names.size) throw new Error(`${written.length} areas for ${names.size} rooms`);
  const taken = [
    ...plan.furniture.map(({ footprint }) => ({ shape: footprint, weight: 1 })),
    // The chairs round a table are drawn and not part of its footprint.
    ...plan.furniture.filter(({ type }) => type === "TABLE").map(({ footprint }) => ({ weight: 1, shape: [{ x: Math.min(...footprint.map(({ x }) => x)) - 400, y: Math.min(...footprint.map(({ y }) => y)) - 400 }, { x: Math.max(...footprint.map(({ x }) => x)) + 400, y: Math.max(...footprint.map(({ y }) => y)) + 400 }] })),
    // A door's swing: the square in front of it, on the side it opens to. It is mostly empty floor, so it counts less.
    ...plan.openings.filter(({ type }) => type === "DOOR").map((door) => {
      const into = intoRoom(door);
      const to = door.swing === "OUTWARD" ? -door.width - door.faces.outside : door.width + door.faces.inside;
      const far = (point: Point): Point => ({ x: point.x + into.x * to, y: point.y + into.y * to });
      return { weight: 0.3, shape: [door.start, door.end, far(door.end), far(door.start)] };
    })
  ].map(({ shape, weight }) => ({ weight, minX: Math.min(...shape.map(({ x }) => x)) - 60, maxX: Math.max(...shape.map(({ x }) => x)) + 60, minY: Math.min(...shape.map(({ y }) => y)) - 60, maxY: Math.max(...shape.map(({ y }) => y)) + 60 }));
  for (const [, name, area] of written) {
    const half = { x: area!.length * size * 0.27, y: size * 0.5 };
    let best: { at: Point; cost: number } | undefined;
    for (const { bounds } of spaces.filter(({ compound }) => compound === name)) {
      const middle = { x: (bounds.minX + bounds.maxX) / 2, y: (bounds.minY + bounds.maxY) / 2 };
      for (let x = bounds.minX + 100; x <= bounds.maxX - 100; x += 50) {
        for (let y = bounds.minY + 100; y <= bounds.maxY - 100; y += 50) {
          const box = { minX: x - half.x, maxX: x + half.x, minY: y - half.y, maxY: y + half.y };
          const covered = taken.reduce((sum, other) => sum + other.weight * Math.max(0, Math.min(box.maxX, other.maxX) - Math.max(box.minX, other.minX)) * Math.max(0, Math.min(box.maxY, other.maxY) - Math.max(box.minY, other.minY)), 0);
          const beyond = Math.max(0, bounds.minX + 200 - box.minX) + Math.max(0, box.maxX - bounds.maxX + 200) + Math.max(0, bounds.minY + 200 - box.minY) + Math.max(0, box.maxY - bounds.maxY + 200);
          const cost = covered + beyond * 2 * size + Math.hypot(x - middle.x, y - middle.y) * 5;
          if (!best || cost < best.cost) best = { at: { x, y }, cost };
        }
      }
    }
    if (!best) throw new Error(`no room called ${name}`);
    out.push(text(sheet(best.at), area!));
  }

  const points = plan.walls.filter((wall) => wall.type === "OUTER").flatMap(wallPolygon);
  const [minX, maxX, minY, maxY] = [Math.min(...points.map(({ x }) => x)), Math.max(...points.map(({ x }) => x)), Math.min(...points.map(({ y }) => y)), Math.max(...points.map(({ y }) => y))];
  const line = (a: Point, b: Point): string => `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${ink}" stroke-width="18"/>`;
  const a = sheet({ x: minX, y: maxY });
  const b = sheet({ x: maxX, y: minY });
  const top = a.y - 500;
  const side = a.x - 500;
  out.push(line({ x: a.x, y: top }, { x: b.x, y: top }), line({ x: side, y: a.y }, { x: side, y: b.y }));
  for (const x of [a.x, b.x]) out.push(line({ x, y: top - 130 }, { x, y: top + 130 }));
  for (const y of [a.y, b.y]) out.push(line({ x: side - 130, y }, { x: side + 130, y }));
  const along = { x: side - 260, y: (a.y + b.y) / 2 };
  out.push(text({ x: (a.x + b.x) / 2, y: top - 260 }, `${((maxX - minX) / 1000).toFixed(2)} m`), text(along, `${((maxY - minY) / 1000).toFixed(2)} m`, `transform="rotate(-90 ${along.x} ${along.y})"`));
  return svg.replace("</svg>", `${out.join("\n")}</svg>`);
}
