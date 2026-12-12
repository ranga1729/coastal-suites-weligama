import Image from "next/image";
import Link from "next/link";
import host from "@/public/owner/owner.jpeg";

export default function HostSection() {
  return (
    <section
      id="host"
      className="w-full scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-subtle) py-16 text-(--text-primary) md:py-24"
    >
      <div className="mx-auto max-w-340 px-5 sm:px-6 md:px-12">
        <div className="rounded-3xl border border-(--border-hairline) bg-(--bg-canvas) p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left 4 Columns: Owner Portrait */}
            <div className="lg:col-span-4">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-(--border-hairline) bg-(--bg-subtle) lg:max-w-none">
                <Image
                  src={host}
                  alt="Madhuka Baduwalage, host of Coastal Suites Weligama"
                  fill
                  sizes="(max-width: 1024px) 90vw, 33vw"
                  className="object-cover object-top"
                />
                {/* Subtle Frosted Caption Pill */}
                <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-(--border-hairline) bg-[rgba(252,251,247,0.92)] px-4 py-2.5 backdrop-blur-md">
                  <p className="text-sm font-medium text-(--text-primary)">
                    Madhuka Baduwalage
                  </p>
                  <p className="text-xs text-(--text-secondary)">
                    Founder &amp; Host &middot; Coastal Suites Weligama
                  </p>
                </div>
              </div>
            </div>

            {/* Right 8 Columns: Story & Hosting Highlights */}
            <div className="lg:col-span-8 lg:pl-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--accent-botanical)">
                Your host
              </p>
              <h2 className="mt-3 font-serif text-2xl font-medium leading-[1.15] tracking-tight text-balance text-(--text-primary) sm:text-3xl lg:text-4xl">
                Meet your host
              </h2>

              <p className="mt-5 text-left text-base leading-relaxed text-(--text-secondary) md:text-lg">
                Coastal Suites Weligama is owned and hosted by{" "}
                <strong className="font-medium text-(--text-primary)">
                  Madhuka Baduwalage
                </strong>
                , an A/L Physics teacher at Royal College, Colombo 7, with a deep
                passion for welcoming travelers to Sri Lanka&apos;s southern
                coast. He created this three-suite garden villa to offer a calm,
                well-maintained retreat just 500 meters from Weligama Beach.
              </p>

              <p className="mt-4 text-left text-base leading-relaxed text-(--text-secondary)">
                During your stay, your privacy is completely respected. Each
                suite operates independently with no shared indoor spaces while
                the host remains readily available by phone or message whenever
                you need local advice on the best surf breaks, neighborhood
                cafes, or anything around the property.
              </p>

              {/* Quick Host Trust Strip */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-(--border-hairline) pt-6 sm:gap-3">
                <span className="rounded-full bg-(--accent-tint) px-3.5 py-2 text-xs font-medium text-(--text-primary)">
                  <strong>Languages:</strong> English &amp; Sinhala
                </span>
                <span className="rounded-full border border-(--border-hairline) bg-(--bg-subtle) px-3.5 py-2 text-xs text-(--text-secondary)">
                  Local surf &amp; cafe tips
                </span>
                <span className="rounded-full border border-(--border-hairline) bg-(--bg-subtle) px-3.5 py-2 text-xs text-(--text-secondary)">
                  Direct phone &amp; message support
                </span>
              </div>

              <div className="mt-7">
                <Link
                  href="/#plan-your-stay"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-(--accent-primary) px-6 py-3 text-sm font-medium text-(--text-primary) transition-colors hover:bg-(--accent-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas) sm:w-auto"
                >
                  Message the host
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
