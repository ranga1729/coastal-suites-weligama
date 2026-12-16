import { FEATURES } from "@/data/data";
import WhyChooseUsCard from "@/components/why-choose-us-card";

export default function WhyChooseSection() {
  return (
    <section
      aria-label="Why choose Coastal Suites Weligama"
      className="w-full border-b border-(--border-hairline) bg-(--bg-canvas) py-16 text-(--text-primary) sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-340 px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--accent-botanical)">
              Why stay with us
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-balance text-(--text-primary) sm:text-4xl">
              A calm, comfortable base for Weligama.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-(--text-secondary) sm:text-base">
              The essentials that matter most to surf mornings and slow
              evenings: space, privacy, and easy comfort close to the bay.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-(--text-muted)">
              Made for relaxed coastal stays
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {FEATURES.map((feature) => (
                <WhyChooseUsCard
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
