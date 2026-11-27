import type { SceneId } from "@/types/scene";
import type { SavedProgress } from "./progress.ts";

export interface GameState {
  readonly scene: SceneId;
  readonly discovered: readonly string[];
  readonly selected: readonly string[];
  readonly openGiftId: string | null;
  /** chest currently being attempted (mini-game on screen) */
  readonly challengeGiftId: string | null;
  /** how many times the Grinch slammed each chest shut: the more, the kinder the next attempt */
  readonly slams: Readonly<Record<string, number>>;
  /** a line he grumbles in the lair right after a slam */
  readonly grumble: string | null;
  /** the hidden lamp was touched: alarm, then the Grinch gives the whole list away */
  readonly panic: boolean;
  readonly cheated: boolean;
  /** the loot list is on screen / has been shown once on its own */
  readonly lootOpen: boolean;
  readonly lootSeen: boolean;
  /** the closing cartoon iris */
  readonly finale: boolean;
}

export type GameAction =
  | { readonly type: "goto"; readonly scene: SceneId }
  | { readonly type: "open"; readonly giftId: string }
  | { readonly type: "close" }
  | { readonly type: "challenge"; readonly giftId: string }
  | { readonly type: "leave" }
  | { readonly type: "solve"; readonly giftId: string }
  | { readonly type: "slam"; readonly giftId: string; readonly grumble: string }
  | { readonly type: "clearGrumble" }
  | { readonly type: "panic" }
  | { readonly type: "cheat"; readonly giftIds: readonly string[] }
  | { readonly type: "openLoot" }
  | { readonly type: "closeLoot" }
  | { readonly type: "finale" }
  | { readonly type: "toggleSelect"; readonly giftId: string }
  /** back from a previous visit: straight to the lair with what was won */
  | { readonly type: "restore"; readonly save: SavedProgress };

export const initialState: GameState = {
  scene: "intro",
  discovered: [],
  selected: [],
  openGiftId: null,
  challengeGiftId: null,
  slams: {},
  grumble: null,
  panic: false,
  cheated: false,
  lootOpen: false,
  lootSeen: false,
  finale: false,
};

const toggle = (list: readonly string[], id: string): readonly string[] =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

/** Pure reducer: every transition returns a new state, nothing is mutated. */
export function reduce(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "goto":
      return {
        ...state,
        scene: action.scene,
        openGiftId: null,
        challengeGiftId: null,
      };
    case "open":
      return {
        ...state,
        openGiftId: action.giftId,
        discovered: state.discovered.includes(action.giftId)
          ? state.discovered
          : [...state.discovered, action.giftId],
      };
    case "close":
      return { ...state, openGiftId: null };
    case "challenge":
      return { ...state, challengeGiftId: action.giftId };
    case "leave":
      return { ...state, challengeGiftId: null };
    case "solve":
      return {
        ...state,
        challengeGiftId: null,
        openGiftId: action.giftId,
        discovered: state.discovered.includes(action.giftId)
          ? state.discovered
          : [...state.discovered, action.giftId],
      };
    case "slam":
      return {
        ...state,
        challengeGiftId: null,
        grumble: action.grumble,
        slams: {
          ...state.slams,
          [action.giftId]: (state.slams[action.giftId] ?? 0) + 1,
        },
      };
    case "clearGrumble":
      return { ...state, grumble: null };
    case "panic":
      return { ...state, panic: true };
    case "cheat":
      return {
        ...state,
        panic: false,
        cheated: true,
        lootOpen: true,
        lootSeen: true,
        challengeGiftId: null,
        openGiftId: null,
        discovered: [...new Set([...state.discovered, ...action.giftIds])],
      };
    case "openLoot":
      return { ...state, lootOpen: true, lootSeen: true };
    case "closeLoot":
      return { ...state, lootOpen: false };
    case "finale":
      return { ...state, lootOpen: false, finale: true };
    case "toggleSelect":
      return { ...state, selected: toggle(state.selected, action.giftId) };
    case "restore":
      return {
        ...state,
        scene: action.save.scene,
        discovered: action.save.discovered,
        selected: action.save.selected,
        lootSeen: action.save.lootSeen,
        cheated: action.save.cheated,
      };
  }
}
