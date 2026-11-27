import type { DialogueLine } from "@/types/character";

export type GiftPriority = "low" | "medium" | "high";

export interface Gift {
  readonly id: string;
  readonly reference: string;
  readonly name: string;
  /** the Grinch's humorous justification, shown on the dossier */
  readonly description: string;
  /** product photo, served from public/ (e.g. /gifts/antivol.webp) */
  readonly image: string;
  readonly price?: number;
  readonly currency: string;
  readonly priority: GiftPriority;
  readonly productUrl?: string;
  readonly challengeId: string;
  readonly sortOrder: number;
  readonly active: boolean;
  /** what he says when this chest opens: a different scene for each, so it never gets tiresome */
  readonly reveal: readonly DialogueLine[];
  /** where the chest sits in the lair picture, in % of its width/height */
  readonly chest: { readonly x: number; readonly y: number };
}
