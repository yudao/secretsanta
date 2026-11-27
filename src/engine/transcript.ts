import type { DialogueLine, ExpressionId } from "@/types/character";

export const WORD_MS = 230;

export const splitWords = (text: string): readonly string[] =>
  text.split(/\s+/).filter(Boolean);

const norm = (w: string): string =>
  w
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9'-]/g, "");

/** Where a beat lands: a word index, or the first word matching the given text (punctuation and accents ignored). */
export function beatIndex(
  words: readonly string[],
  at: number | string,
): number {
  if (typeof at === "number") return at;
  const i = words.findIndex((w) => norm(w) === norm(at));
  return i < 0 ? Number.POSITIVE_INFINITY : i;
}

/** Extra silence after a word, so punctuation lands like speech. */
export function pauseAfter(word: string): number {
  if (word.endsWith("...")) return 520;
  if (/[.!?]+$/.test(word)) return 340;
  if (word.endsWith(",")) return 190;
  return 0;
}

/** Milliseconds from the start of the line at which each word appears. */
export function revealTimes(
  words: readonly string[],
  lead = 280,
): readonly number[] {
  const times: number[] = [];
  let t = lead;
  for (const w of words) {
    times.push(t);
    t += WORD_MS + pauseAfter(w);
  }
  return times;
}

/** His face once `shownWords` words are on screen: the last beat reached wins. */
export function faceAt(line: DialogueLine, shownWords: number): ExpressionId {
  const words = splitWords(line.text);
  let face = line.expression;
  for (const b of line.beats ?? [])
    if (beatIndex(words, b.at) < shownWords) face = b.expression;
  return face;
}
