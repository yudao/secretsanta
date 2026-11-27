// deterministic pseudo-random: the server and the client must draw the same sky
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  // rounded: React prints long floats differently on the server and in the browser, which breaks hydration
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
};
const r2 = (n: number) => Math.round(n * 100) / 100;

const STARS = Array.from({ length: 78 }, (_, i) => ({
  left: r2(rnd(i, 1) * 100),
  top: r2(rnd(i, 2) * 100),
  size: r2(1 + rnd(i, 3) * 2.2),
  dur: r2(2.2 + rnd(i, 4) * 4.5),
  delay: r2(rnd(i, 5) * 6),
}));
const SPARKLES = Array.from({ length: 7 }, (_, i) => ({
  left: r2(6 + rnd(i, 11) * 88),
  top: r2(4 + rnd(i, 12) * 70),
  size: r2(14 + rnd(i, 13) * 14),
  dur: r2(3 + rnd(i, 14) * 3),
  delay: r2(rnd(i, 15) * 5),
}));

/** Twinkling stars and a few glinting sparkles: the Christmas sky before anything goes wrong. */
export function Starfield() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-[62%]"
    >
      {STARS.map((s, i) => (
        <span
          key={i}
          className="star absolute rounded-full bg-[#f2f0e8]"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            ["--d" as string]: `${s.dur}s`,
            ["--delay" as string]: `${s.delay}s`,
          }}
        />
      ))}
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="sparkle absolute"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            ["--d" as string]: `${s.dur}s`,
            ["--delay" as string]: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
