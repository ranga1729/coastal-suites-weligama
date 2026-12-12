import Image from "next/image";
import VillaFloorplan from "./villa-floorplan";
import first_image from "@/public/other-images/afternoon-at-weligama.jpg";
import overlapping_image from "@/public/other-images/people-with-surf-boards.jpg";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-16 text-(--text-primary) sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-340 px-5 sm:px-6 md:px-12">
        {/* Top Half: Editorial Story (Left) + Staggered Photo Collage (Right) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left 7 Columns */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-(--accent-botanical-bg) px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] uppercase text-(--accent-botanical)">
              500m to Weligama Bay &middot; Private garden villa
            </span>

            <h2 className="mt-5 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-balance text-(--text-primary) sm:text-4xl lg:text-5xl">
              Five minutes from the surf, tucked away in quiet coastal greenery.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-(--text-secondary) md:text-lg">
              Coastal Suites Weligama sits in the ideal sweet spot just a{" "}
              <strong className="font-medium text-(--text-primary)">
                flat 500-meter walk (~6 minutes)
              </strong>{" "}
              from Weligama Beach, surf breaks, and local cafes, yet set back
              from the busy main road in a calm residential pocket.
            </p>

            <p className="mt-4 text-base leading-relaxed text-(--text-secondary)">
              Designed as an intimate three-suite sanctuary, every room is
              completely independent with its own private external garden
              entrance and zero shared indoor hallways, giving you boutique-hotel
              privacy alongside shared tropical grounds.
            </p>

            {/* 3-Metric Proof Strip */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-y border-(--border-hairline) py-5 sm:grid-cols-3 sm:gap-4">
              <div className="pb-4 sm:pb-0">
                <p className="text-xl font-semibold text-(--text-primary) sm:text-2xl">
                  500m
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-(--text-secondary)">
                  ~6-min walk to Weligama Beach
                </p>
              </div>
              <div className="border-t border-(--border-hairline) pt-4 sm:border-t-0 sm:border-x sm:px-4 sm:pt-0">
                <p className="text-xl font-semibold text-(--text-primary) sm:text-2xl">
                  3 Suites
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-(--text-secondary)">
                  Separate external entrances
                </p>
              </div>
              <div className="border-t border-(--border-hairline) pt-4 sm:border-t-0 sm:pt-0">
                <p className="text-xl font-semibold text-(--text-primary) sm:text-2xl">
                  1-6 Guests
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-(--text-secondary)">
                  Book 1 suite or the whole villa
                </p>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Staggered Two-Photo Composition */}
          <div className="relative flex flex-col lg:col-span-6">
            {/* Top-Right Back Photo (Shifted right to create diagonal balance) */}
            <div className="relative ml-auto aspect-square w-[78%] overflow-hidden rounded-2xl border border-(--border-hairline) bg-(--bg-subtle) sm:w-[74%]">
              <Image
                src={first_image}
                alt="Sunlit private suite entrance and tropical garden at Coastal Suites Weligama"
                fill
                sizes="(max-width: 1024px) 74vw, 32vw"
                className="object-cover"
              />
            </div>

            {/* Bottom-Left Front Photo (Larger scale + crisp canvas cutout border) */}
            <div className="relative z-10 -mt-14 aspect-square w-[68%] overflow-hidden rounded-2xl border-[6px] border-(--bg-canvas) bg-(--bg-subtle) shadow-sm sm:-mt-24 sm:w-[66%] sm:border-8 lg:-mt-28 xl:-mt-36">
              <Image
                src={overlapping_image}
                alt="Weligama Beach waves just 500 meters from the villa"
                fill
                sizes="(max-width: 1024px) 66vw, 28vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom Half: Interactive 2.5D Architectural Villa Plan */}
        <div className="mt-14 sm:mt-16 md:mt-24">
          <VillaFloorplan />
        </div>
      </div>
    </section>
  );
}
