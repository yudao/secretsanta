import assert from "node:assert/strict";
import { test } from "node:test";
import { initialState, reduce } from "./game-state.ts";

test("opening a chest discovers the gift once and keeps state immutable", () => {
  const a = reduce(initialState, { type: "open", giftId: "g1" });
  const b = reduce(a, { type: "open", giftId: "g1" });
  assert.deepEqual(a.discovered, ["g1"]);
  assert.deepEqual(b.discovered, ["g1"]);
  assert.deepEqual(initialState.discovered, []);
  assert.equal(b.openGiftId, "g1");
});

test("selection toggles and survives closing the dossier", () => {
  let s = reduce(initialState, { type: "open", giftId: "g2" });
  s = reduce(s, { type: "toggleSelect", giftId: "g2" });
  s = reduce(s, { type: "close" });
  assert.deepEqual(s.selected, ["g2"]);
  assert.equal(s.openGiftId, null);
  s = reduce(s, { type: "toggleSelect", giftId: "g2" });
  assert.deepEqual(s.selected, []);
});

test("changing scene closes any open dossier", () => {
  const s = reduce(reduce(initialState, { type: "open", giftId: "g3" }), {
    type: "goto",
    scene: "lair",
  });
  assert.equal(s.scene, "lair");
  assert.equal(s.openGiftId, null);
});

test("a chest only counts as discovered once its challenge is solved", () => {
  let s = reduce(initialState, { type: "challenge", giftId: "g1" });
  assert.equal(s.challengeGiftId, "g1");
  assert.deepEqual(s.discovered, []);
  s = reduce(s, { type: "solve", giftId: "g1" });
  assert.deepEqual(s.discovered, ["g1"]);
  assert.equal(s.openGiftId, "g1");
  assert.equal(s.challengeGiftId, null);
});

test("a slam closes the chest, counts, makes him grumble, and loses nothing", () => {
  let s = reduce(initialState, { type: "challenge", giftId: "g2" });
  s = reduce(s, { type: "slam", giftId: "g2", grumble: "grr" });
  s = reduce(s, { type: "challenge", giftId: "g2" });
  s = reduce(s, { type: "slam", giftId: "g2", grumble: "grr!" });
  assert.equal(s.slams.g2, 2);
  assert.equal(s.challengeGiftId, null);
  assert.equal(s.grumble, "grr!");
  assert.deepEqual(s.discovered, []);
  assert.equal(reduce(s, { type: "clearGrumble" }).grumble, null);
  assert.deepEqual(initialState.slams, {});
});

test("the hidden lamp: panic first, then every dossier is revealed at once and the loot list opens", () => {
  let s = reduce(initialState, { type: "open", giftId: "g1" });
  s = reduce(s, { type: "panic" });
  assert.equal(s.panic, true);
  assert.deepEqual(s.discovered, ["g1"]);
  s = reduce(s, { type: "cheat", giftIds: ["g1", "g2", "g3"] });
  assert.deepEqual(s.discovered, ["g1", "g2", "g3"]);
  assert.equal(s.panic, false);
  assert.equal(s.cheated, true);
  assert.equal(s.lootOpen, true);
  assert.equal(s.openGiftId, null);
});

test("loot list opens and closes, and confirming it starts the finale", () => {
  let s = reduce(initialState, { type: "openLoot" });
  assert.equal(s.lootOpen, true);
  assert.equal(s.lootSeen, true);
  s = reduce(s, { type: "closeLoot" });
  assert.equal(s.lootOpen, false);
  s = reduce(reduce(s, { type: "openLoot" }), { type: "finale" });
  assert.equal(s.finale, true);
  assert.equal(s.lootOpen, false);
});

test("restore lands in the lair with what was won, nothing transient", () => {
  const next = reduce(
    { ...initialState, panic: true, openGiftId: "g1" },
    {
      type: "restore",
      save: {
        scene: "lair",
        discovered: ["g1", "g2"],
        selected: ["g2"],
        lootSeen: true,
        cheated: false,
      },
    },
  );
  assert.equal(next.scene, "lair");
  assert.deepEqual(next.discovered, ["g1", "g2"]);
  assert.deepEqual(next.selected, ["g2"]);
  assert.equal(next.lootSeen, true);
});
