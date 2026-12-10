import Link from "next/link";
import BentoGallery from "@/components/gallery/bento-gallery";

export const metadata = {
  title: "Gallery | Coastal Suites Weligama",
  description:
    "Explore the sunlit bedrooms, private en-suite bathrooms, and tropical garden exterior of Coastal Suites Weligama, 500m from Weligama Beach.",
};

export default function GalleryPage() {
  return (
    <main className="w-full min-h-screen bg-[#FCFBF7] text-[#181715]">
      {/* Compact Editorial Page Header */}
      <section className="max-w-360 mx-auto px-4 sm:px-8 lg:px-12 pt-12 pb-8 md:pt-16 md:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            {/* <span className="inline-flex items-center gap-2 rounded-full bg-[#EBF1EE] px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.08em] uppercase text-[#3E6359]">
              VISUAL TOUR · COASTAL SUITES WELIGAMA
            </span> */}
            <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#181715]">
              Inside our coastal sanctuary.
            </h1>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#57534A]">
            Take a closer look at our suites, private en-suite
            bathrooms, and quiet tropical garden grounds just 500 meters from
            Weligama Bay.
          </p>
        </div>
      </section>

      {/* Full-Page Bento Gallery */}
      <BentoGallery />

      {/* Bottom Conversion Strip */}
      <section className="max-w-360 mx-auto px-4 sm:px-8 lg:px-12 pb-16 md:pb-24">
        <div className="rounded-3xl border border-[#E6DFD1] bg-[#F4EFE4] px-6 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#3E6359]">
              3 PRIVATE SUITES · 500M TO THE SURF
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#181715]">
              Ready to plan your stay in Weligama?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/suites"
              className="rounded-full border border-[#181715]/25 hover:border-[#181715] px-6 py-3 text-sm font-medium text-[#181715] transition-colors"
            >
              Compare Suites
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-[#F2B84B] hover:bg-[#D99B26] px-6 py-3 text-sm font-medium text-[#181715] transition-colors"
            >
              Check Availability
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}