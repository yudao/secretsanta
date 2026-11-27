/** The intro as a staged sequence: a calm night first, the Grinch last. */
export const STAGES = [
  "rise",
  "title",
  "hold",
  "glitch",
  "strike",
  "beat",
  "tag",
  "eyes",
  "talk",
] as const;
export type Stage = (typeof STAGES)[number];

/** how long each stage lasts (ms) before the next one starts */
export const STAGE_MS: Record<Exclude<Stage, "talk">, number> = {
  rise: 3000, // the door has just opened: the camera tilts up, the music plays
  title: 7000, // "OPÉRATION SECRET SANTA" appears; the camera finishes its tilt
  hold: 2500, // everything is still: just the music, the stars
  glitch: 1800, // the record stops, the lights flicker, the title breaks
  strike: 2800, // the record restarts, rock; a spray can rattles and crosses out SANTA
  beat: 1600, // silence in the title
  tag: 1100, // "The Grinch" is sprayed letter by letter; the peek starts as soon as "THE" is done
  eyes: 5200, // in the dark, a head peeks over the bottom edge up to the eyes, ducks, comes back annoyed (same face throughout)
};

export const level = (s: Stage): number => STAGES.indexOf(s);
