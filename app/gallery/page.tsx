import BentoGallery from "@/components/gallery/bento-gallery";
import MainCtaSection from "@/components/main-cta-section";

export const metadata = {
  title: "Gallery | Coastal Suites Weligama",
  description:
    "Explore the sunlit bedrooms, private en-suite bathrooms, and tropical garden exterior of Coastal Suites Weligama, 500m from Weligama Beach.",
};

export default function GalleryPage() {
  return (
    <main className="w-full min-h-screen bg-(--bg-canvas) text-(--text-primary)">
      {/* Compact Editorial Page Header */}
      <section className="mx-auto max-w-360 px-4 pt-24 pb-8 sm:px-8 md:px-12 md:pt-32 md:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-medium tracking-tight text-(--text-primary)">
              Inside our coastal sanctuary.
            </h1>
          </div>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-(--text-secondary)">
            Take a closer look at our suites, private en-suite
            bathrooms, and quiet tropical garden grounds just 500 meters from
            Weligama Bay.
          </p>
        </div>
      </section>

      {/* Full-Page Bento Gallery */}
      <BentoGallery />
      <MainCtaSection />
    </main>
  );
}
