"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useReducer, useState } from "react";
import { BriefingScene } from "@/components/scenes/BriefingScene";
import { ChallengeScene } from "@/components/scenes/ChallengeScene";
import { FinaleScene } from "@/components/scenes/FinaleScene";
import { IntroScene } from "@/components/scenes/IntroScene";
import { LairScene } from "@/components/scenes/LairScene";
import { LootList } from "@/components/scenes/LootList";
import { PanicScene } from "@/components/scenes/PanicScene";
import { RevealScene } from "@/components/scenes/RevealScene";
import { RestartButton } from "@/components/ui/RestartButton";
import { EnterGate } from "@/components/ui/EnterGate";
import { SceneSlate, type Slate } from "@/components/ui/SceneSlate";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { CHALLENGES } from "@/data/challenges";
import { GIFTS } from "@/data/gifts";
import { SLAM_GRUMBLES } from "@/data/mutters";
import { initialState, reduce } from "@/engine/game-state";
import { soundtrack } from "@/lib/audio/soundtrack";
import { loadProgress, saveProgress } from "@/lib/progress-store";
import type { SceneId } from "@/types/scene";

/** the place cards shown while moving between places: house -> control centre -> lair */
const SLATES: Partial<Record<SceneId, Slate>> = {
  briefing: { kicker: "Sous-sol 1", title: "Centre de contrôle" },
  lair: { kicker: "Sous-sol 2", title: "La GrinchCave" },
};
/** where the camera pushes into each place before it goes dark (transform-origin) */
const PUSH_ORIGIN: Partial<Record<SceneId, string>> = {
  intro: "48% 38%", // the lit window of the house
  briefing: "50% 60%",
};

const gifts = GIFTS.filter((g) => g.active).toSorted(
  (a, b) => a.sortOrder - b.sortOrder,
);
const challengeFor = (giftId: string | null) => {
  const gift = gifts.find((g) => g.id === giftId);
  const challenge =
    gift && CHALLENGES.find((c) => c.id === gift.challengeId && c.enabled);
  return gift && challenge ? { gift, challenge } : null;
};

export function Experience() {
  const [state, dispatch] = useReducer(reduce, initialState);
  const open = gifts.find((g) => g.id === state.openGiftId);
  const attempt = challengeFor(state.challengeGiftId);
  const [soundOn, setSoundOn] = useState(true);
  const reduceMotion = useReducedMotion();
  // a move between places: the camera pushes in and the place card shows; the scene swaps under the black
  const [move, setMove] = useState<{ to: SceneId; slate: Slate } | null>(null);
  // once the screen is black the old place is hidden for good: black stays black until the new one comes in
  const [blackout, setBlackout] = useState(false);
  const pushing = move !== null && state.scene !== move.to;
  const goTo = (scene: SceneId) => {
    const slate = SLATES[scene];
    if (slate && !reduceMotion) setMove({ to: scene, slate });
    else dispatch({ type: "goto", scene });
  };

  const [entered, setEntered] = useState(false);

  // sound is on by default; the gate tap is the user gesture that lets the browser play it
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("debug"))
      (window as unknown as { __gf?: unknown }).__gf = { soundtrack, dispatch };
    soundtrack.setEnabled(soundOn);
  }, [soundOn]);

  const [gateDone, setGateDone] = useState(false);

  // the rock carries the whole intro; the background theme starts with the screens that follow
  useEffect(() => {
    if (entered && state.scene !== "intro") soundtrack.play("sneaky");
  }, [entered, state.scene]);

  // the door starts to open: the intro (and the carol) begin right then, under the door
  const enter = () => {
    if (state.scene === "intro") soundtrack.play("carol"); // resuming in the lair: straight to the background theme
    setEntered(true);
  };

  // the browser keeps the progress: coming back lands in the lair with the chests already won
  useEffect(() => {
    const save = loadProgress(gifts.map((g) => g.id));
    if (save) dispatch({ type: "restore", save });
  }, []);
  useEffect(() => {
    saveProgress(state);
  }, [state]);

  // once every chest is open, the loot list shows up by itself (once)
  const allFound = state.discovered.length === gifts.length;
  const quiet = !state.openGiftId && !state.challengeGiftId && !state.panic;
  useEffect(() => {
    if (
      !entered ||
      state.scene !== "lair" ||
      !allFound ||
      state.lootSeen ||
      !quiet
    )
      return;
    const t = setTimeout(() => dispatch({ type: "openLoot" }), 900);
    return () => clearTimeout(t);
  }, [entered, state.scene, allFound, state.lootSeen, quiet]);

  // a chest opens through its mini-game; one already won (or without a challenge) just opens
  const onOpen = (giftId: string) =>
    dispatch(
      state.discovered.includes(giftId) || !challengeFor(giftId)
        ? { type: "open", giftId }
        : { type: "challenge", giftId },
    );

  return (
    <>
      {!gateDone && (
        <EnterGate onOpen={enter} onDone={() => setGateDone(true)} />
      )}
      {entered && (
        <>
          <div className="fixed left-1 top-[max(0.25rem,env(safe-area-inset-top))] z-[70] flex items-center">
            <SoundToggle
              muted={!soundOn}
              onToggle={() => setSoundOn((on) => !on)}
            />
            <RestartButton />
          </div>
          <div className="fixed inset-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={state.scene}
                style={{
                  transformOrigin: PUSH_ORIGIN[state.scene] ?? "50% 50%",
                }}
                initial={{ opacity: 0, scale: move ? 1.14 : 1 }}
                animate={
                  pushing
                    ? { opacity: blackout ? 0 : 1, scale: 1.3 }
                    : { opacity: 1, scale: 1 }
                }
                exit={{
                  opacity: 0,
                  transition: { duration: reduceMotion ? 0.3 : 0.01 },
                }}
                transition={
                  pushing
                    ? blackout
                      ? { duration: 0 }
                      : { duration: 0.9, ease: "easeIn" }
                    : {
                        duration: move ? 1 : 0.6,
                        delay: 0,
                        ease: "easeOut",
                      }
                }
              >
                {state.scene === "intro" && (
                  <IntroScene onStart={() => goTo("briefing")} />
                )}
                {state.scene === "briefing" && (
                  <BriefingScene onContinue={() => goTo("lair")} />
                )}
                {state.scene === "lair" && (
                  <LairScene
                    gifts={gifts}
                    discovered={state.discovered}
                    onOpen={onOpen}
                    grumble={state.grumble}
                    lampUsed={state.cheated || state.panic}
                    onLamp={() => dispatch({ type: "panic" })}
                    onOpenLoot={() => dispatch({ type: "openLoot" })}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          {move && (
            <SceneSlate
              slate={move.slate}
              onBlack={() => setBlackout(true)}
              onCovered={() => dispatch({ type: "goto", scene: move.to })}
              onDone={() => {
                setMove(null);
                setBlackout(false);
              }}
            />
          )}

          <AnimatePresence>
            {attempt && (
              <ChallengeScene
                key={attempt.gift.id}
                gift={attempt.gift}
                challenge={attempt.challenge}
                slams={state.slams[attempt.gift.id] ?? 0}
                onSolved={() =>
                  dispatch({ type: "solve", giftId: attempt.gift.id })
                }
                onLeave={() => dispatch({ type: "leave" })}
                onSlammed={() =>
                  dispatch({
                    type: "slam",
                    giftId: attempt.gift.id,
                    grumble:
                      SLAM_GRUMBLES[
                        (state.slams[attempt.gift.id] ?? 0) %
                          SLAM_GRUMBLES.length
                      ],
                  })
                }
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {open && (
              <RevealScene
                key={open.id}
                gift={open}
                selected={state.selected.includes(open.id)}
                onToggle={() =>
                  dispatch({ type: "toggleSelect", giftId: open.id })
                }
                onClose={() => dispatch({ type: "close" })}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {state.lootOpen && (
              <LootList
                gifts={gifts}
                discovered={state.discovered}
                selected={state.selected}
                onToggle={(giftId) =>
                  dispatch({ type: "toggleSelect", giftId })
                }
                onConfirm={() => dispatch({ type: "finale" })}
                onClose={() => dispatch({ type: "closeLoot" })}
              />
            )}
          </AnimatePresence>
          {state.panic && (
            <PanicScene
              onDone={() =>
                dispatch({ type: "cheat", giftIds: gifts.map((g) => g.id) })
              }
            />
          )}
          {state.finale && (
            <FinaleScene
              loot={gifts.filter((g) => state.selected.includes(g.id))}
              onRestart={() => window.location.reload()}
            />
          )}
        </>
      )}
    </>
  );
}
