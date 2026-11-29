const LINK = "underline decoration-gold/50 underline-offset-2 hover:text-ink";

/** Attribution required by the CC BY 4.0 music. Native <details>: no state, keyboard and screen reader for free. */
export function Credits() {
  return (
    <details className="w-full max-w-xs text-center text-xs leading-relaxed text-ink-2">
      <summary className="cursor-pointer text-[0.7rem] uppercase tracking-[0.3em] text-gold/80 hover:text-gold">
        Crédits
      </summary>
      <p className="mt-3">
        Musique : « Jingle Bells » et « Sneaky Snitch », de{" "}
        <a
          className={LINK}
          href="https://incompetech.com"
          target="_blank"
          rel="noreferrer"
        >
          Kevin MacLeod
        </a>
        ; « Jingle Bells Rock », de{" "}
        <a
          className={LINK}
          href="https://ende.app"
          target="_blank"
          rel="noreferrer"
        >
          Sascha Ende
        </a>
        . Licence{" "}
        <a
          className={LINK}
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noreferrer"
        >
          CC BY 4.0
        </a>
        .
      </p>
      <p className="mt-2">
        Portraits et décors générés par IA. Le Grinch appartient à Dr. Seuss
        Enterprises : projet de fan, non officiel, non commercial.
      </p>
      <p className="mt-2">
        <a
          className={LINK}
          href="https://github.com/yudao/secretsanta"
          target="_blank"
          rel="noreferrer"
        >
          Code source
        </a>
      </p>
    </details>
  );
}
