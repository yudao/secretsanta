const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/** Subtle film grain + vignette over the whole scene. */
export function FilmGrain() {
  return (
    <>
      <div
        aria-hidden
        className="film-grain pointer-events-none absolute inset-[-10%] opacity-[0.09] mix-blend-overlay"
        style={{ backgroundImage: NOISE }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(5,8,6,0.65) 100%)",
        }}
      />
    </>
  );
}
