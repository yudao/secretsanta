import assert from "node:assert/strict";
import { test } from "node:test";
import { codeFromClues } from "./code-breaker.ts";
import {
  isActive,
  isSolvable,
  isTimingSolvable,
  minLaserCells,
  parseLaserGrid,
  step,
} from "./laser-grid.ts";
import { buildDeck, isMatch } from "./memory.ts";
import { pickLine } from "./reactions.ts";
import {
  INTRO_LINES,
  BRIEFING_LINES,
  LAIR_LINES,
  REVEAL_LINES,
  PANIC_LINES,
  FINALE_LINES,
  FINALE_LAST,
} from "../data/dialogue.ts";
import { GIFTS } from "../data/gifts.ts";
import {
  beatIndex,
  faceAt,
  pauseAfter,
  revealTimes,
  splitWords,
} from "./transcript.ts";

test("code is derived from the clues", () => {
  assert.equal(
    codeFromClues([{ digit: 6 }, { digit: 0 }, { digit: 1 }]),
    "601",
  );
});

test("laser grid: parse, walls, solvability, blinking lasers", () => {
  const g = parseLaserGrid(["S.L", ".#M", "..T"]);
  assert.equal(g.rows, 3);
  assert.deepEqual(g.start, { r: 0, c: 0 });
  assert.deepEqual(g.target, { r: 2, c: 2 });
  assert.equal(step(g, { r: 0, c: 1 }, 1, 0), null); // wall below
  assert.equal(step(g, { r: 0, c: 0 }, -1, 0), null); // edge
  assert.equal(isSolvable(g), true);
  assert.equal(isSolvable(parseLaserGrid(["S#T"])), false);
  assert.equal(isActive("L", 0), true);
  assert.equal(isActive("L", 1), false);
  assert.equal(isActive("M", 1), true);
  assert.throws(() => parseLaserGrid(["S.", ".X"]));
  assert.throws(() => parseLaserGrid(["S.", ".."]));
});

test("memory deck holds each symbol exactly twice and is a shuffled copy", () => {
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const deck = buildDeck(["tree", "gift", "star"], rand);
  assert.equal(deck.length, 6);
  for (const s of ["tree", "gift", "star"])
    assert.equal(deck.filter((c) => c.symbol === s).length, 2);
  const [a, b] = deck.filter((c) => c.symbol === "tree");
  assert.equal(isMatch(a, b), true);
  assert.equal(isMatch(a, a), false);
});

test("reactions never repeat the previous line", () => {
  const pool = ["a", "b", "c"];
  let last: number | null = null;
  for (let i = 0; i < 500; i++) {
    const { index } = pickLine(pool, last, Math.random);
    assert.notEqual(index, last);
    last = index;
  }
  assert.equal(pickLine(["x"], 0, Math.random).text, "x");
});

test("transcript: words appear in order, punctuation adds pauses, faces follow the words", () => {
  const words = splitWords("Oh non... Encore des visiteurs.");
  assert.deepEqual(words, ["Oh", "non...", "Encore", "des", "visiteurs."]);
  const times = revealTimes(words);
  assert.equal(times.length, 5);
  for (let i = 1; i < times.length; i++) assert.ok(times[i] > times[i - 1]);
  assert.ok(pauseAfter("non...") > pauseAfter("des"));
  const line = {
    text: "Oh non... Encore des visiteurs.",
    expression: "suspicious",
    reply: "ok",
    beats: [{ at: 2, expression: "angry" }],
  } as const;
  assert.equal(faceAt(line, 0), "suspicious");
  assert.equal(faceAt(line, 2), "suspicious");
  assert.equal(faceAt(line, 3), "angry");
});

test("every scripted line is answered by the player, and every face beat lands on a real word", () => {
  for (const line of [
    ...INTRO_LINES,
    ...BRIEFING_LINES,
    ...LAIR_LINES,
    ...REVEAL_LINES,
    ...PANIC_LINES,
    ...FINALE_LINES,
    FINALE_LAST,
    ...GIFTS.flatMap((g) => g.reveal),
  ]) {
    if (line !== FINALE_LAST)
      assert.ok(line.reply.length > 0, `no reply for: ${line.text}`);
    const words = splitWords(line.text);
    for (const b of line.beats ?? []) {
      const i = beatIndex(words, b.at);
      assert.ok(
        Number.isFinite(i) && i >= 0 && i < words.length,
        `beat "${b.at}" not found in: ${line.text}`,
      );
    }
  }
  assert.equal(
    beatIndex(splitWords("Laissez-la dehors, elle"), "Laissez-la"),
    0,
  );
  assert.equal(
    beatIndex(splitWords("Qui paie l'électricité ? MOI !"), "moi"),
    4,
  );
});

test("laser: no route dodges the beams, and the grid can still be won by timing", () => {
  const free = parseLaserGrid(["S.L", "...", "..T"]);
  assert.equal(minLaserCells(free), 0); // a path with no beam at all: too easy
  const stuck = parseLaserGrid(["SLT"]);
  assert.equal(minLaserCells(stuck), 1);
  assert.equal(isTimingSolvable(stuck), true); // wait for the beam to go off, then cross
  const never = parseLaserGrid(["SLMT"]); // two beams in a row, one lit in each phase: no safe step between them
  assert.equal(isTimingSolvable(never), false);
  // the demo grid is checked by the schema (>= 3 beams on every route, solvable by timing) when it loads
});
