export const EXPRESSION_IDS = [
  "idle",
  "welcome",
  "suspicious",
  "angry",
  "laughing",
  "surprised",
  "disappointed",
  "thinking",
  "victory",
  "defeated",
] as const;

export type ExpressionId = (typeof EXPRESSION_IDS)[number];

export interface DialogueLine {
  readonly text: string;
  readonly expression: ExpressionId;
  /** what the player says to make him go on: the button label. There is never a bare "Suivant": it is a conversation. */
  readonly reply: string;
  /** face changes tied to words: when word `at` appears (an index, or the word itself), he switches to `expression` */
  readonly beats?: readonly { readonly at: number | string; readonly expression: ExpressionId }[];
}
