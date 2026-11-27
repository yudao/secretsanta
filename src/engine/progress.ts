import { z } from "zod";
import type { GameState } from "./game-state.ts";

/** What the browser keeps between visits: the lair, the chests won, the loot picked. Nothing else. */
export const SAVE_KEY = "grinch-files:v1";

const saveSchema = z.object({
  scene: z.literal("lair"),
  discovered: z.array(z.string()),
  selected: z.array(z.string()),
  lootSeen: z.boolean(),
  cheated: z.boolean(),
});
export type SavedProgress = z.output<typeof saveSchema>;

/** The part of the state worth keeping, or null while there is no progress yet (still in the intro). */
export function toSave(state: GameState): SavedProgress | null {
  if (state.scene !== "lair") return null;
  return {
    scene: "lair",
    discovered: [...state.discovered],
    selected: [...state.selected],
    lootSeen: state.lootSeen,
    cheated: state.cheated,
  };
}

/** Reads what was stored. Never trusts it: bad JSON, wrong shape or gifts that no longer exist are dropped. */
export function parseSave(
  raw: string | null,
  giftIds: readonly string[],
): SavedProgress | null {
  if (!raw) return null;
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return null;
  }
  const parsed = saveSchema.safeParse(json);
  if (!parsed.success) return null;
  const known = (ids: readonly string[]) =>
    ids.filter((id) => giftIds.includes(id));
  return {
    ...parsed.data,
    discovered: known(parsed.data.discovered),
    selected: known(parsed.data.selected),
  };
}
