/** Picks a line from a pool, never the one just used (when the pool allows it). */
export function pickLine(
  pool: readonly string[],
  lastIndex: number | null,
  rand: () => number,
): { text: string; index: number } {
  if (pool.length === 0) return { text: "", index: -1 };
  if (pool.length === 1) return { text: pool[0], index: 0 };
  let index = Math.floor(rand() * pool.length);
  if (index === lastIndex)
    index = (index + 1 + Math.floor(rand() * (pool.length - 1))) % pool.length;
  return { text: pool[index], index };
}
