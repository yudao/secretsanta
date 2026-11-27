interface Props {
  found: number;
  total: number;
  /** tapping the counter opens the loot list */
  onOpenLoot?: () => void;
}

/** One single button: how many chests are open out of how many. It opens the loot list. */
export function MissionHud({ found, total, onOpenLoot }: Props) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-end px-4 pt-[max(0.5rem,env(safe-area-inset-top))]">
      <button
        type="button"
        onClick={onOpenLoot}
        aria-label={`Ouvrir mon butin : ${found} coffre${found > 1 ? "s" : ""} ouvert${found > 1 ? "s" : ""} sur ${total}`}
        className="pointer-events-auto min-h-11 border border-gold/40 bg-bg/70 px-4 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-glow"
      >
        <span className="font-display text-2xl leading-none text-ink">
          {found}
          <span className="text-ink-2"> / {total}</span>
        </span>
        <span aria-hidden className="mt-1 block h-[2px] w-full bg-ink-2/25">
          <span
            className="block h-full bg-grinch transition-[width] duration-700"
            style={{ width: `${(found / total) * 100}%` }}
          />
        </span>
      </button>
    </div>
  );
}
