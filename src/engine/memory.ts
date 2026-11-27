export interface Card {
  readonly id: number;
  readonly symbol: string;
}

/** Two cards per symbol, shuffled (Fisher-Yates on a copy). `rand` is injected so tests are deterministic. */
export function buildDeck(
  symbols: readonly string[],
  rand: () => number,
): readonly Card[] {
  const deck = symbols.flatMap((symbol, i) => [
    { id: i * 2, symbol },
    { id: i * 2 + 1, symbol },
  ]);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export const isMatch = (a: Card, b: Card): boolean =>
  a.id !== b.id && a.symbol === b.symbol;
