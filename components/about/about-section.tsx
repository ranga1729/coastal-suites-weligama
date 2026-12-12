import Image from "next/image";
import VillaFloorplan from "./villa-floorplan";
import first_image from "@/public/other-images/afternoon-at-weligama.jpg"
import overlapping_image from "@/public/other-images/people-with-surf-boards.jpg"

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full scroll-mt-24 border-b border-[#E6DFD1] bg-[#FCFBF7] py-20 text-[#181715] md:py-28"
    >
      <div className="max-w-340 mx-auto px-6 md:px-12">
        {/* Top Half: Editorial Story (Left) + Staggered Photo Collage (Right) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left 7 Columns */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EBF1EE] px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.08em] uppercase text-[#3E6359]">
              500M TO WELIGAMA BAY · PRIVATE GARDEN VILLA
            </span>

            <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] tracking-tight text-[#181715]">
              Five minutes from the surf, tucked away in quiet coastal greenery.
            </h2>

            <p className="mt-6 text-base md:text-lg leading-relaxed text-[#57534A]">
              Coastal Suites Weligama sits in the ideal sweet spot just a{" "}
              <strong className="font-medium text-[#181715]">
                flat 500-meter walk (~6 minutes)
              </strong>{" "}
              from Weligama Beach, surf breaks, and local cafes, yet set back
              from the busy main road in a calm residential pocket.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#57534A]">
              Designed as an intimate three-suite sanctuary, every room is
              completely independent with its own private external garden
              entrance and zero shared indoor hallways, giving you boutique-hotel
              privacy alongside shared tropical grounds.
            </p>

            {/* 3-Metric Proof Strip */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#E6DFD1] py-5">
              <div>
                <p className="text-xl sm:text-2xl font-semibold text-[#181715]">
                  500m
                </p>
                <p className="mt-0.5 text-xs text-[#57534A]">
                  ~6-min walk to Weligama Beach
                </p>
              </div>
              <div className="border-x border-[#E6DFD1] px-4">
                <p className="text-xl sm:text-2xl font-semibold text-[#181715]">
                  3 Suites
                </p>
                <p className="mt-0.5 text-xs text-[#57534A]">
                  Separate external entrances
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-semibold text-[#181715]">
                  1-6 Guests
                </p>
                <p className="mt-0.5 text-xs text-[#57534A]">
                  Book 1 suite or the whole villa
                </p>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Staggered Two-Photo Composition */}
          <div className="lg:col-span-6 relative flex flex-col">
            {/* Top-Right Back Photo (Shifted right to create diagonal balance) */}
            <div className="relative ml-auto w-[74%] aspect-4/4 overflow-hidden rounded-2xl border border-[#E6DFD1] bg-[#F4EFE4]">
              <Image
                src={first_image}
                alt="Sunlit private suite entrance and tropical garden at Coastal Suites Weligama"
                fill
                sizes="(max-width: 1024px) 74vw, 32vw"
                className="object-cover"
              />
            </div>

            {/* Bottom-Left Front Photo (Larger scale + crisp canvas cutout border) */}
            <div className="relative z-10 -mt-24 sm:-mt-32 lg:-mt-28 xl:-mt-36 w-[66%] aspect-square overflow-hidden rounded-2xl border-[6px] sm:border-8 border-[#FCFBF7] bg-[#F4EFE4] shadow-sm">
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
        <div className="mt-16 md:mt-24">
          <VillaFloorplan />
        </div>
      </div>
    </section>
  );
}