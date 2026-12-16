import Image from "next/image";
import { FEATURES } from "@/data/data";
import WhyChooseUsCard from "@/components/why-choose-us-card";
import turtles from "@/public/other-images/sea-turtles.jpg";

export default function WhyChooseSection() {
  return (
    <section
      aria-label="Why choose Coastal Suites Weligama"
      className="w-full border-b border-(--border-hairline) bg-(--bg-canvas) py-16 text-(--text-primary) sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-340 px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-balance text-(--text-primary) sm:text-4xl">
              Why choose us?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-(--text-secondary) sm:text-base">
              The essentials that matter most for a relaxed stay in Weligama,
              all in one place.
            </p>

            <div className="relative mt-8 aspect-4/3 w-full max-w-md overflow-hidden rounded-2xl border border-(--border-hairline) bg-(--bg-subtle)">
              <Image
                src={turtles}
                alt="Sea turtles near Weligama on Sri Lanka's south coast"
                fill
                sizes="(max-width: 1024px) 100vw, 28rem"
                className="object-cover"
              />
            </div>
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
