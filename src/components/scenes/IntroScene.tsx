"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { GrinchStage } from "@/components/character/GrinchStage";
import { useDialogue } from "@/components/character/useDialogue";
import { Button } from "@/components/ui/Button";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { GLITCH_FILTER_ID, GlitchFilter } from "@/components/ui/GlitchFilter";
import { SnowCanvas } from "@/components/ui/SnowCanvas";
import { SprayTitle } from "@/components/ui/SprayTitle";
import { Starfield } from "@/components/ui/Starfield";
import { INTRO_LINES } from "@/data/dialogue";
import { soundtrack } from "@/lib/audio/soundtrack";
import { DialogueDock } from "./DialogueDock";
import { STAGES, STAGE_MS, level, type Stage } from "./intro-stages";
import { asset } from "@/lib/asset";

export function IntroScene({ onStart }: { onStart: () => void }) {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<Stage>("rise");
  const lv = level(stage);
  const talking = stage === "talk";
  const { index, line, expression, echo, shown, ready, isLast, advance, skip } =
    useDialogue(INTRO_LINES, talking);

  useEffect(() => {
    if (stage === "talk") return;
    const t = setTimeout(
      () => setStage(STAGES[level(stage) + 1]),
      STAGE_MS[stage] * (reduce ? 0.15 : 1),
    );
    return () => clearTimeout(t);
  }, [stage, reduce]);

  // the soundtrack follows the staging
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    if (stage === "glitch") {
      soundtrack.vinylStop(); // the carol stops like a record on a turntable
      soundtrack.glitch({ seconds: 1.4 }); // and the picture breaks
    }
    if (stage === "strike") {
      at(250, () => soundtrack.play("rock", 350)); // then the rock version, right on the break, and a spray can
      soundtrack.rattle({ delay: 0, seconds: 0.3 });
      soundtrack.spray({ delay: 0.35, seconds: 1.2 });
      soundtrack.spray({ delay: 1.55, seconds: 0.95 });
    }
    if (stage === "tag")
      for (let i = 0; i < 10; i++)
        if (i !== 3) soundtrack.spray({ delay: i * 0.24, seconds: 0.2 }); // one hiss per letter
    return () => timers.forEach(clearTimeout);
  }, [stage]);

  const skipAll = () => {
    soundtrack.play("rock"); // the rock carries the intro; when it ends, the background theme follows
    setStage("talk");
    skip();
  };

  const glitching = lv === 3 && !reduce;
  const jolt = reduce
    ? undefined
    : lv === 3
      ? { x: [0, -8, 10, -6, 7, 0], y: [0, 4, -5, 3, 0, 0] }
      : { x: 0, y: 0 };
  const dim = [0, 0, 0, 0, 0, 0.35, 0.5, 0.74, 0][lv] ?? 0;
  // mounted (and measured) from the beat on, far below the screen; he peeks as the last drips of the tag run
  const grinchPhase =
    lv < 5 ? null : lv < 7 ? "hidden" : lv === 7 ? "peek" : "stand";

  return (
    <motion.main
      className="relative h-dvh w-full overflow-hidden bg-bg"
      style={{ filter: glitching ? `url(#${GLITCH_FILTER_ID})` : undefined }}
      animate={jolt}
      transition={{ duration: lv === 3 ? 0.7 : 0.2 }}
    >
      <GlitchFilter active={glitching} />
      {/* the camera tilts up: the set starts high (the snowy rocks) and descends to show the house and the sky. It is still when the title changes. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(#04080f_0%,#0a1a1d_52%,#0b100d_100%)]"
      />
      <motion.div
        aria-hidden
        className="absolute inset-0 scale-[1.22] bg-cover bg-no-repeat bg-[position:79%_50%] [transform-origin:50%_46%] [mask-image:linear-gradient(to_bottom,#000_0%,#000_78%,transparent_100%)] md:bg-[position:50%_42%] md:[transform-origin:70%_44%]"
        style={{
          backgroundImage: `url(${asset("/scenes/lair-exterior.webp")})`,
        }}
        initial={{ y: reduce ? "0%" : "-38%" }}
        animate={{ y: "0%" }}
        transition={{ duration: reduce ? 0 : 10, ease: [0.4, 0, 0.2, 1] }}
      />
      <Starfield />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg/90"
      />
      <SnowCanvas count={64} />
      {/* darkness grows around the title, then lifts as his head comes up with the dialogue */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[8] bg-black"
        animate={{ opacity: dim }}
        transition={{ duration: lv === 8 ? 1.8 : 0.8 }}
      />

      <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-end px-1 pt-[max(0.25rem,env(safe-area-inset-top))]">
        {!isLast && (
          <Button
            variant="ghost"
            onClick={skipAll}
            className="!min-h-11 !px-3 !text-[0.68rem]"
          >
            Passer l&apos;intro
          </Button>
        )}
      </div>

      {lv >= 1 && (
        <header className="absolute inset-x-0 top-[9%] z-20 px-4 text-center md:top-[6%]">
          <SprayTitle level={lv} />
        </header>
      )}

      {grinchPhase && (
        <GrinchStage
          phase={grinchPhase}
          expression={talking ? expression : "suspicious"}
        />
      )}
      {talking && (
        <DialogueDock
          line={line}
          index={index}
          total={INTRO_LINES.length}
          shown={shown}
          ready={ready}
          echo={echo}
          isLast={isLast}
          onNext={advance}
          onLast={onStart}
        />
      )}

      {/* the break: the lights cut out for a moment */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[25] bg-black"
        initial={{ opacity: 0 }}
        animate={
          lv === 3 && !reduce
            ? { opacity: [0, 0.55, 0, 0.3, 0, 0.8, 0, 0.2, 0] }
            : { opacity: 0 }
        }
        transition={{ duration: 1.6, ease: "linear" }}
      />
      {glitching && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[26] overflow-hidden"
        >
          <div className="scanlines absolute inset-0 opacity-70" />
          {[12, 27, 41, 58, 73, 88].map((top, i) => (
            <span
              key={top}
              className="glitch-bar absolute left-0 w-full"
              style={{
                top: `${top}%`,
                height: `${0.4 + (i % 3) * 0.5}%`,
                animationDelay: `${i * 0.05}s`,
                background:
                  i % 2 ? "rgba(185,230,106,0.38)" : "rgba(255,255,255,0.2)",
              }}
            />
          ))}
        </div>
      )}
      <FilmGrain />
    </motion.main>
  );
}
