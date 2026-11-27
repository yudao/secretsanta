import assert from "node:assert/strict";
import { test } from "node:test";
import { initialState } from "./game-state.ts";
import { parseSave, toSave } from "./progress.ts";

const IDS = ["g1", "g2", "g3"];

test("nothing is kept while still in the intro, and the lair round-trips", () => {
  assert.equal(toSave(initialState), null);
  const state = {
    ...initialState,
    scene: "lair" as const,
    discovered: ["g1"],
    selected: ["g1"],
    lootSeen: true,
  };
  assert.deepEqual(parseSave(JSON.stringify(toSave(state)), IDS), {
    scene: "lair",
    discovered: ["g1"],
    selected: ["g1"],
    lootSeen: true,
    cheated: false,
  });
});

test("a damaged or outdated save is ignored, unknown gifts are dropped", () => {
  assert.equal(parseSave(null, IDS), null);
  assert.equal(parseSave("{not json", IDS), null);
  assert.equal(parseSave(JSON.stringify({ scene: "intro" }), IDS), null);
  const stale = JSON.stringify({
    scene: "lair",
    discovered: ["g1", "gone"],
    selected: ["gone"],
    lootSeen: false,
    cheated: false,
  });
  const save = parseSave(stale, IDS);
  assert.deepEqual(save?.discovered, ["g1"]);
  assert.deepEqual(save?.selected, []);
});
