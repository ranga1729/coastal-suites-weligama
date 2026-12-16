import { FEATURES } from "@/data/data";
import type { LucideIcon } from "lucide-react";
import {
  Bath,
  DoorOpen,
  Maximize2,
  Snowflake,
  TreePalm,
  Waves,
} from "lucide-react";

export default function WhyChooseSection() {
  return (
    <section
      aria-label="Why choose Coastal Suites Weligama"
      className="w-full border-b border-(--border-hairline) bg-(--bg-subtle) py-16 text-(--text-primary) sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-340 px-5 sm:px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--accent-botanical)">
            Why stay with us
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-balance text-(--text-primary) sm:text-4xl">
            Everything you need for a relaxed coastal stay.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-(--text-secondary) sm:text-base">
            Thoughtful comforts, private space, and an easy Weligama location
            come together in one calm garden villa.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-(--border-hairline) bg-(--bg-canvas) p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-(--accent-primary) hover:shadow-[0_8px_24px_rgba(24,23,21,0.04)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-(--accent-botanical-bg) text-(--accent-botanical) ring-1 ring-(--border-hairline)">
                  <Icon className="size-5" aria-hidden="true" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-base font-semibold tracking-tight text-(--text-primary)">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
