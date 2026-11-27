"use client";

import { useCallback, useEffect, useState } from "react";
import { faceAt, revealTimes, splitWords } from "@/engine/transcript";
import type { DialogueLine } from "@/types/character";

/**
 * Dialogue sequencer: each line is "transcribed" word by word, his face follows the words
 * (line.beats), and nothing moves on until the player taps "Suivant". A first tap while a line
 * is still typing completes it; the next tap goes on.
 */
export function useDialogue(lines: readonly DialogueLine[], active = true) {
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [echo, setEcho] = useState<string | null>(null);
  const [reveal, setReveal] = useState({ line: 0, words: 0 });
  const last = lines.length - 1;
  const line = lines[index];
  const total = splitWords(line.text).length;
  const shown = reveal.line === index ? reveal.words : 0;

  useEffect(() => {
    if (!active) return;
    const timers = revealTimes(splitWords(lines[index].text)).map((ms, i) =>
      setTimeout(
        () =>
          setReveal((r) =>
            r.line === index && r.words > i ? r : { line: index, words: i + 1 },
          ),
        ms,
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, [active, index, lines]);

  const advance = useCallback(() => {
    if (!active || finished) return;
    if (shown < total) setReveal({ line: index, words: total });
    else if (index < last) {
      setEcho(line.reply);
      setIndex(index + 1);
    } else setFinished(true);
  }, [active, finished, shown, total, index, last, line.reply]);

  const skip = useCallback(() => {
    setIndex(last);
    setReveal({ line: last, words: splitWords(lines[last].text).length });
    setEcho(null);
    setFinished(true);
  }, [last, lines]);

  return {
    index,
    line,
    expression: faceAt(line, shown),
    echo,
    shown,
    total,
    ready: shown >= total,
    isLast: index === last,
    finished,
    advance,
    skip,
  };
}
