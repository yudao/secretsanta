export type Cell = "." | "#" | "S" | "T" | "L" | "M";
export interface Pos {
  readonly r: number;
  readonly c: number;
}
export interface LaserGrid {
  readonly rows: number;
  readonly cols: number;
  readonly cells: readonly (readonly Cell[])[];
  readonly start: Pos;
  readonly target: Pos;
}

const VALID = new Set([".", "#", "S", "T", "L", "M"]);

/** `.` floor, `#` wall, `S` start, `T` target, `L` laser on in phase 0, `M` laser on in phase 1. */
export function parseLaserGrid(lines: readonly string[]): LaserGrid {
  const cols = lines[0]?.length ?? 0;
  let start: Pos | null = null;
  let target: Pos | null = null;
  const cells = lines.map((line, r) => {
    if (line.length !== cols)
      throw new Error(
        `laser grid row ${r} has ${line.length} cells, expected ${cols}`,
      );
    return [...line].map((ch, c) => {
      if (!VALID.has(ch))
        throw new Error(`laser grid: unknown cell "${ch}" at ${r},${c}`);
      if (ch === "S") start = { r, c };
      if (ch === "T") target = { r, c };
      return ch as Cell;
    });
  });
  if (!start || !target)
    throw new Error("laser grid needs exactly one S and one T");
  return { rows: lines.length, cols, cells, start, target };
}

export const isActive = (cell: Cell, phase: 0 | 1): boolean =>
  cell === "L" ? phase === 0 : cell === "M" ? phase === 1 : false;

/** The move result, or null when it hits a wall or the edge. */
export function step(
  g: LaserGrid,
  from: Pos,
  dr: number,
  dc: number,
): Pos | null {
  const r = from.r + dr;
  const c = from.c + dc;
  if (r < 0 || c < 0 || r >= g.rows || c >= g.cols || g.cells[r][c] === "#")
    return null;
  return { r, c };
}

/** Reachability ignoring lasers: a grid is fair if the target can be reached by crossing lasers at the right time. */
export function isSolvable(g: LaserGrid): boolean {
  const seen = new Set<string>([`${g.start.r},${g.start.c}`]);
  const queue: Pos[] = [g.start];
  while (queue.length) {
    const p = queue.shift()!;
    if (p.r === g.target.r && p.c === g.target.c) return true;
    for (const [dr, dc] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const n = step(g, p, dr, dc);
      if (n && !seen.has(`${n.r},${n.c}`)) {
        seen.add(`${n.r},${n.c}`);
        queue.push(n);
      }
    }
  }
  return false;
}

const DIRS = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;
const isLaser = (cell: Cell): boolean => cell === "L" || cell === "M";

/** The fewest laser cells any route to the target must cross, whatever the timing (0 = a free path exists). */
export function minLaserCells(g: LaserGrid): number {
  const cost = g.cells.map((row) => row.map(() => Infinity));
  cost[g.start.r][g.start.c] = 0;
  for (let changed = true; changed;) {
    changed = false;
    for (let r = 0; r < g.rows; r++)
      for (let c = 0; c < g.cols; c++) {
        if (cost[r][c] === Infinity) continue;
        for (const [dr, dc] of DIRS) {
          const n = step(g, { r, c }, dr, dc);
          if (!n) continue;
          const next = cost[r][c] + (isLaser(g.cells[n.r][n.c]) ? 1 : 0);
          if (next < cost[n.r][n.c]) {
            cost[n.r][n.c] = next;
            changed = true;
          }
        }
      }
  }
  return cost[g.target.r][g.target.c];
}

/**
 * Can the target be reached by moving (instant) and waiting (the beams swap), never standing on a lit beam?
 * Searches (cell, phase) states, so a grid that is reachable on paper but impossible to time is rejected.
 */
export function isTimingSolvable(g: LaserGrid): boolean {
  const key = (p: Pos, ph: 0 | 1) => `${p.r},${p.c},${ph}`;
  const seen = new Set<string>([key(g.start, 0)]);
  const queue: [Pos, 0 | 1][] = [[g.start, 0]];
  while (queue.length) {
    const [p, ph] = queue.shift()!;
    if (p.r === g.target.r && p.c === g.target.c) return true;
    const options: [Pos, 0 | 1][] = [];
    for (const [dr, dc] of DIRS) {
      const n = step(g, p, dr, dc);
      if (n && !isActive(g.cells[n.r][n.c], ph)) options.push([n, ph]);
    }
    const flipped: 0 | 1 = ph === 0 ? 1 : 0;
    if (!isActive(g.cells[p.r][p.c], flipped)) options.push([p, flipped]);
    for (const [n, nph] of options) {
      const k = key(n, nph);
      if (!seen.has(k)) {
        seen.add(k);
        queue.push([n, nph]);
      }
    }
  }
  return false;
}
