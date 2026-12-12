interface Props {
  fullVillaMode: boolean;
  setFullVillaMode: (fullVillaMode: boolean) => void;
}

export default function AboutSectionHeader({
  fullVillaMode,
  setFullVillaMode,
}: Props) {
  return (
    <div className="flex flex-col gap-4 border-b border-(--border-hairline) pb-5 md:flex-row md:items-center md:justify-between md:pb-6">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-(--accent-botanical-bg) px-3 py-1 font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-(--accent-botanical)">
          Interactive architectural plan
        </span>
        <h3 className="mt-2.5 font-serif text-2xl font-medium tracking-tight text-(--text-primary) text-balance sm:text-[1.7rem]">
          Three independent suites, zero shared hallways
        </h3>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-(--text-secondary)">
          Tap a suite on the plan to inspect its layout, private entrance, and
          shared garden access.
        </p>
      </div>

      {/* Mode Toggle: Individual Suite vs. Full 3-Suite Villa Buyout */}
      <div
        role="group"
        aria-label="Floor plan view mode"
        className="inline-flex w-full self-start rounded-full border border-(--border-hairline) bg-(--bg-canvas) p-1 sm:w-auto"
      >
        <button
          type="button"
          aria-pressed={!fullVillaMode}
          onClick={() => setFullVillaMode(false)}
          className={`min-h-11 flex-1 cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors sm:flex-none ${
            !fullVillaMode
              ? "bg-(--accent-primary) text-(--text-primary)"
              : "text-(--text-secondary) hover:text-(--text-primary)"
          }`}
        >
          Individual suites
        </button>
        <button
          type="button"
          aria-pressed={fullVillaMode}
          onClick={() => setFullVillaMode(true)}
          className={`min-h-11 flex-1 cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors sm:flex-none ${
            fullVillaMode
              ? "bg-(--accent-primary) text-(--text-primary)"
              : "text-(--text-secondary) hover:text-(--text-primary)"
          }`}
        >
          Full villa (all 3 suites)
        </button>
      </div>
    </div>
  );
}
