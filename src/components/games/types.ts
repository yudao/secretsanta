export interface GameProps<C> {
  config: C;
  onSolve: () => void;
  onMistake: () => void;
  /** the shell freezes the game while the Grinch reacts */
  disabled?: boolean;
}
