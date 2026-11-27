"use client";

import { useEffect, useRef } from "react";

export const GLITCH_FILTER_ID = "grinch-glitch";

/**
 * A real digital glitch for the whole scene: horizontal tearing (a displacement map driven by banded noise) and
 * red/blue channel splitting, re-rolled every few frames, with some frames left clean so it stutters.
 * Put `filter: url(#grinch-glitch)` on what should glitch, only while `active`.
 */
export function GlitchFilter({ active }: { active: boolean }) {
  const noise = useRef<SVGFETurbulenceElement>(null);
  const tear = useRef<SVGFEDisplacementMapElement>(null);
  const red = useRef<SVGFEOffsetElement>(null);
  const blue = useRef<SVGFEOffsetElement>(null);

  useEffect(() => {
    if (!active) return;
    const reset = () => {
      tear.current?.setAttribute("scale", "0");
      red.current?.setAttribute("dx", "0");
      blue.current?.setAttribute("dx", "0");
    };
    const roll = () => {
      const hit = Math.random() > 0.38;
      noise.current?.setAttribute("seed", String((Math.random() * 200) | 0));
      noise.current?.setAttribute(
        "baseFrequency",
        `0.002 ${(0.04 + Math.random() * 0.5).toFixed(3)}`,
      );
      tear.current?.setAttribute(
        "scale",
        hit ? String(24 + Math.random() * 90) : "0",
      );
      red.current?.setAttribute(
        "dx",
        hit ? String(-6 - Math.random() * 22) : "0",
      );
      blue.current?.setAttribute(
        "dx",
        hit ? String(6 + Math.random() * 22) : "0",
      );
    };
    roll();
    const id = setInterval(roll, 75);
    return () => {
      clearInterval(id);
      reset();
    };
  }, [active]);

  return (
    <svg
      aria-hidden
      width="0"
      height="0"
      className="pointer-events-none absolute"
    >
      <filter
        id={GLITCH_FILTER_ID}
        x="-6%"
        y="-2%"
        width="112%"
        height="104%"
        colorInterpolationFilters="sRGB"
      >
        <feTurbulence
          ref={noise}
          type="fractalNoise"
          baseFrequency="0.002 0.2"
          numOctaves="1"
          seed="1"
          result="noise"
        />
        <feDisplacementMap
          ref={tear}
          in="SourceGraphic"
          in2="noise"
          scale="0"
          xChannelSelector="R"
          yChannelSelector="G"
          result="torn"
        />
        <feColorMatrix
          in="torn"
          type="matrix"
          values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
          result="r"
        />
        <feColorMatrix
          in="torn"
          type="matrix"
          values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
          result="g"
        />
        <feColorMatrix
          in="torn"
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
          result="b"
        />
        <feOffset ref={red} in="r" dx="0" dy="0" result="r2" />
        <feOffset ref={blue} in="b" dx="0" dy="0" result="b2" />
        <feBlend in="r2" in2="g" mode="screen" result="rg" />
        <feBlend in="rg" in2="b2" mode="screen" />
      </filter>
    </svg>
  );
}
