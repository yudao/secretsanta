"use client";

import type { Challenge } from "@/types/challenge";
import { CodeBreaker } from "./CodeBreaker";
import { LaserEscape } from "./LaserEscape";
import { MemoryGame } from "./MemoryGame";
import { ObjectDetective } from "./ObjectDetective";
import { RiddleGame } from "./RiddleGame";

interface Props {
  challenge: Challenge;
  onSolve: () => void;
  onMistake: () => void;
  disabled?: boolean;
}

/** Picks the mini-game for a challenge. The shell never knows which one it hosts. */
export function ChallengeGame({ challenge, ...rest }: Props) {
  switch (challenge.type) {
    case "code":
      return <CodeBreaker config={challenge.configuration} {...rest} />;
    case "memory":
      return <MemoryGame config={challenge.configuration} {...rest} />;
    case "riddle":
      return <RiddleGame config={challenge.configuration} {...rest} />;
    case "detective":
      return <ObjectDetective config={challenge.configuration} {...rest} />;
    case "laser":
      return <LaserEscape config={challenge.configuration} {...rest} />;
  }
}
