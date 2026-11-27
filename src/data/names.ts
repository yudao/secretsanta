export interface SpinningEntry {
  readonly name: string;
  /** crossed out, as a running gag */
  readonly struck?: boolean;
  /** shown right after the name, not crossed out */
  readonly emoji?: string;
}

/** The name the sentence starts with: it stays a moment, then the others spin and he never comes back. */
export const FIRST_NAME: SpinningEntry = { name: "Kevin" };

/** The names that spin, non-stop, in the sentence on the first screen. */
export const SPINNING_NAMES: readonly SpinningEntry[] = [
  { name: "Sandrine" },
  { name: "Patricia" },
  { name: "Brigitte" },
  { name: "Alice" },
  { name: "Warren" },
  { name: "Hugo" },
  { name: "William" },
  { name: "Patrick" },
  { name: "Davy" },
  { name: "Holly", struck: true, emoji: "🐶" },
  { name: "Bali", struck: true, emoji: "🐱" },
];
