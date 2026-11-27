import {
  SAVE_KEY,
  parseSave,
  toSave,
  type SavedProgress,
} from "@/engine/progress";
import type { GameState } from "@/engine/game-state";

/** localStorage can be missing or full (private browsing): then the game simply isn't kept, it still plays. */
export function loadProgress(giftIds: readonly string[]): SavedProgress | null {
  try {
    return parseSave(window.localStorage.getItem(SAVE_KEY), giftIds);
  } catch {
    return null;
  }
}

export function saveProgress(state: GameState): void {
  const save = toSave(state);
  if (!save) return;
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // storage full or blocked: nothing to do, the session continues without saving
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {
    // nothing stored, nothing to clear
  }
}
