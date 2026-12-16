import {
  GUESTS_PER_SUITE,
  SUITE_COUNT,
  TOTAL_GUEST_CAPACITY,
} from "@/data/data";

export default function AvailabilitySummaryEmpty() {
  return (
    <section
      id="availability-summary"
      aria-label="Availability summary"
      className="rounded-2xl border border-(--border-hairline) bg-(--bg-subtle) p-6 sm:p-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-(--accent-botanical-bg) px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-(--accent-botanical)">
            MULTI-SUITE MATCHER
          </span>
          <h2 className="mt-3 font-serif text-2xl font-medium text-(--text-primary) sm:text-3xl">
            Planning a stay for 1 to {TOTAL_GUEST_CAPACITY} guests?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
            Select your check-in date, check-out date, and guest count in the
            search bar above. Each suite accommodates up to{" "}
            <strong className="font-medium text-(--text-primary)">
              {GUESTS_PER_SUITE} guests
            </strong>
            , and our matcher will automatically find all available suites or
            multi-room combinations for your dates.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-3 rounded-2xl border border-(--border-hairline) bg-(--bg-surface) p-4 text-center min-[420px]:grid-cols-3 sm:w-auto sm:min-w-[320px]">
          <div>
            <p className="font-mono text-[10px] uppercase text-(--text-muted)">
              PER SUITE
            </p>
            <p className="mt-1 text-base font-semibold text-(--text-primary)">
              {GUESTS_PER_SUITE} Guests
            </p>
            <p className="text-[11px] text-(--text-secondary)">Private suite</p>
          </div>
          <div className="border-t border-(--border-hairline) pt-3 min-[420px]:border-t-0 min-[420px]:border-x min-[420px]:px-2 min-[420px]:pt-0">
            <p className="font-mono text-[10px] uppercase text-(--text-muted)">
              TOTAL SUITES
            </p>
            <p className="mt-1 text-base font-semibold text-(--text-primary)">
              {SUITE_COUNT} Suites
            </p>
            <p className="text-[11px] text-(--text-secondary)">Private entries</p>
          </div>
          <div className="border-t border-(--border-hairline) pt-3 min-[420px]:border-t-0 min-[420px]:pt-0">
            <p className="font-mono text-[10px] uppercase text-(--text-muted)">
              FULL VILLA
            </p>
            <p className="mt-1 text-base font-semibold text-(--text-primary)">
              {TOTAL_GUEST_CAPACITY} Guests
            </p>
            <p className="text-[11px] text-(--text-secondary)">All suites</p>
          </div>
        </div>
      </div>
    </section>
  );
}
