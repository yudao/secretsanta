import { z } from "zod";
import {
  isTimingSolvable,
  minLaserCells,
  parseLaserGrid,
} from "@/engine/laser-grid";

export const SYMBOLS = [
  "tree",
  "gift",
  "snowflake",
  "star",
  "bell",
  "candy",
] as const;

const choices = (min: number, max = min) =>
  z
    .array(z.object({ label: z.string().min(1), correct: z.boolean() }))
    .min(min)
    .max(max)
    .refine(
      (list) => list.filter((c) => c.correct).length === 1,
      "exactly one choice must be correct",
    );

const base = {
  id: z.string().min(1),
  title: z.string().min(1),
  introduction: z.string().min(1),
  hints: z.array(z.string().min(1)).default([]),
  successMessage: z.array(z.string().min(1)).min(1),
  failureMessages: z.array(z.string().min(1)).min(1),
  enabled: z.boolean().default(true),
  /** mistakes allowed in one attempt; the next one makes the Grinch slam the chest shut (no penalty, retry freely) */
  maxMistakes: z.number().int().min(1).default(3),
  /** the Grinch reacts every N mistakes (memory mismatches are normal play) */
  reactEvery: z.number().int().min(1).default(1),
};

export const challengeSchema = z.discriminatedUnion("type", [
  z.object({
    ...base,
    type: z.literal("code"),
    configuration: z.object({
      clues: z
        .array(
          z.object({
            text: z.string().min(1),
            digit: z.number().int().min(0).max(9),
          }),
        )
        .min(2)
        .max(6),
    }),
  }),
  z.object({
    ...base,
    type: z.literal("memory"),
    configuration: z.object({
      symbols: z.array(z.enum(SYMBOLS)).min(2).max(6),
    }),
  }),
  z.object({
    ...base,
    type: z.literal("riddle"),
    configuration: z.object({
      /** several riddles in a row: all must be answered */
      rounds: z
        .array(z.object({ riddle: z.string().min(1), choices: choices(3, 4) }))
        .min(1)
        .max(3),
    }),
  }),
  z.object({
    ...base,
    type: z.literal("detective"),
    configuration: z.object({
      /** the photo to guess, blurred until clues are opened (a path under public/) */
      image: z.string().startsWith("/gifts/"),
      clues: z.array(z.string().min(1)).min(1).max(4),
      choices: choices(4),
    }),
  }),
  z.object({
    ...base,
    type: z.literal("laser"),
    configuration: z
      .object({ grid: z.array(z.string().min(2)).min(3).max(8) })
      .refine(({ grid }) => {
        try {
          const parsed = parseLaserGrid(grid);
          // timing-solvable, and no route that dodges the beams altogether
          return isTimingSolvable(parsed) && minLaserCells(parsed) >= 3;
        } catch {
          return false;
        }
      }, "laser grid must be valid, solvable in time, with at least 3 beams on every route"),
  }),
]);

export type Challenge = z.output<typeof challengeSchema>;
export type ChallengeType = Challenge["type"];

/** Never trust configuration blindly: parse at the boundary. */
export const parseChallenges = (raw: unknown): readonly Challenge[] =>
  z.array(challengeSchema).parse(raw);
