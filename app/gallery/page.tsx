import BentoGallery from "@/components/gallery/bento-gallery";
import MainCtaSection from "@/components/main-cta-section";

export const metadata = {
  title: "Gallery | Coastal Suites Weligama",
  description:
    "Explore the sunlit bedrooms, private en-suite bathrooms, and tropical garden exterior of Coastal Suites Weligama, 500m from Weligama Beach.",
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen w-full bg-(--bg-canvas) text-(--text-primary)">
      {/* Compact Editorial Page Header */}
      <section className="mx-auto max-w-360 px-4 pb-8 pt-[calc(var(--header-h)+1.25rem)] sm:px-8 md:px-12 md:pb-10 md:pt-[calc(var(--header-h)+2rem)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--accent-botanical)">
              Gallery
            </p>
            <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-balance text-(--text-primary) sm:text-5xl">
              Inside our coastal sanctuary.
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-(--text-secondary) sm:text-base">
            Take a closer look at our suites, private en-suite bathrooms, and
            quiet tropical garden grounds just 500 meters from Weligama Bay.
          </p>
        </div>
      </section>

      {/* Full-Page Bento Gallery */}
      <BentoGallery />
      <MainCtaSection />
    </main>
  );
}
