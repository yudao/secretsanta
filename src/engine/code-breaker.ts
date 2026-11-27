/** The code is derived from the clues, so clues and answer can never disagree. */
export const codeFromClues = (
  clues: readonly { readonly digit: number }[],
): string => clues.map((c) => c.digit).join("");
