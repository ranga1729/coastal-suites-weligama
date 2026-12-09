interface Props {
  fullVillaMode: boolean;
  setFullVillaMode: (fullVillaMode: boolean) => void;
}

export default function AboutSectionHeader({ fullVillaMode, setFullVillaMode }: Props) {
    return (
      <div className="flex flex-col gap-4 border-b border-[#E6DFD1] pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EBF1EE] px-3 py-1 font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-[#3E6359]">
            Interactive Architectural Plan
          </span>
          <h3 className="mt-2.5 text-2xl font-medium tracking-tight text-[#181715]">
            Three Independent Suites, Zero Shared Hallways
          </h3>
          <p className="mt-1 text-sm text-[#57534A]">
            Hover or tap any suite on the villa plan to inspect interior layout,
            private entrances, and shared garden access.
          </p>
        </div>

        {/* Mode Toggle: Individual Suite vs. Full 3-Suite Villa Buyout */}
        <div
          role="group"
          aria-label="Floor plan view mode"
          className="inline-flex self-start rounded-full border border-[#E6DFD1] bg-[#FCFBF7] p-1"
        >
          <button
            type="button"
            onClick={() => setFullVillaMode(false)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              !fullVillaMode
                ? "bg-[#F2B84B] text-[#181715]"
                : "text-[#57534A] hover:text-[#181715]"
            }`}
          >
            Individual Suites
          </button>
          <button
            type="button"
            onClick={() => setFullVillaMode(true)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              fullVillaMode
                ? "bg-[#F2B84B] text-[#181715]"
                : "text-[#57534A] hover:text-[#181715]"
            }`}
          >
            Full Villa (All 3 Suites)
          </button>
        </div>
      </div>
    )
}