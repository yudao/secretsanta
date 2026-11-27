interface Props {
  muted: boolean;
  onToggle: () => void;
}

export function SoundToggle({ muted, onToggle }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={!muted}
      aria-label={muted ? "Activer la musique" : "Couper la musique"}
      className="flex min-h-11 items-center gap-2 border border-ink-2/25 bg-bg/70 px-3 text-[0.68rem] uppercase tracking-[0.3em] text-ink-2 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-glow"
    >
      <span aria-hidden className="inline-flex h-3 items-end gap-[2px]">
        {[0.5, 1, 0.7].map((h, i) => (
          <span
            key={i}
            className="w-[2px] bg-current"
            style={{ height: `${muted ? 25 : h * 100}%` }}
          />
        ))}
      </span>
      Son {muted ? "off" : "on"}
    </button>
  );
}
