import { GUEST_REVIEWS } from "@/data/data";
import ReviewCard from "@/components/reviews/review-card";

export default function ReviewSection() {
  return (
    <section
      id="reviews"
      aria-label="Guest reviews"
      className="w-full scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-16 text-(--text-primary) sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-340 px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--accent-botanical)">
              Guest reviews
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-balance text-(--text-primary) sm:text-4xl">
              Loved by travelers who came for the coast.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-(--text-secondary) sm:text-base">
              Real stays, real impressions, from guests who chose our quiet
              garden suites near Weligama Bay.
            </p>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <div className="flex items-center gap-3 lg:justify-end">
              <p className="font-serif text-3xl font-medium leading-none text-(--text-primary)">
                5.0
              </p>
              <div>
                <p className="text-sm font-medium text-(--text-primary)">
                  Guest favorite feel
                </p>
                <p className="mt-0.5 text-xs text-(--text-muted)">
                  Based on recent guest feedback
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-4">
          {GUEST_REVIEWS.map((review) => (
            <ReviewCard key={review.id} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}
