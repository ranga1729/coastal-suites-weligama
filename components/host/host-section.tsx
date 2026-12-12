import Image from "next/image";
import Link from "next/link";
import host from "@/public/owner/owner.jpeg";

export default function HostSection() {
  return (
    <section
      id="host"
      className="w-full scroll-mt-24 border-b border-[#E6DFD1] bg-[#F4EFE4] py-16 text-[#181715] md:py-24"
    >
      <div className="max-w-340 mx-auto px-6 md:px-12">
        <div className="rounded-3xl border border-[#E6DFD1] bg-[#FCFBF7] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left 4 Columns: Owner Portrait */}
            <div className="lg:col-span-4">
              <div className="relative mx-auto max-w-sm lg:max-w-none aspect-4/5 w-full overflow-hidden rounded-2xl border border-[#E6DFD1] bg-[#F4EFE4]">
                <Image
                  src={host}
                  alt="Madhuka Baduwalage, host of Coastal Suites Weligama"
                  fill
                  sizes="(max-width: 1024px) 90vw, 33vw"
                  className="object-cover object-top"
                />
                {/* Subtle Frosted Caption Pill */}
                <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-[#E6DFD1] bg-[#FCFBF7]/90 backdrop-blur-md px-4 py-2.5">
                  <p className="text-sm font-medium text-[#181715]">
                    Madhuka Baduwalage
                  </p>
                  <p className="text-xs text-[#57534A]">
                    Founder &amp; Host · Coastal Suites Weligama
                  </p>
                </div>
              </div>
            </div>

            {/* Right 8 Columns: Story & Hosting Highlights */}
            <div className="lg:col-span-8 lg:pl-4">

              <h2 className="mt-4 font-serif text-2xl sm:text-3xl lg:text-4xl font-medium leading-[1.15] tracking-tight text-[#181715]">
                Meet Your Host
              </h2>

              <p className="mt-5 text-justify md:text-lg leading-relaxed text-[#57534A]">
                Coastal Suites Weligama is owned and hosted by{" "}
                <strong className="font-medium text-[#181715]">
                  Madhuka Baduwalage
                </strong>
                , an A/L Physics teacher at Royal College, Colombo 7, with a deep
                passion for welcoming travelers to Sri Lanka&apos;s southern
                coast. He created this three-suite garden villa to offer a
                calm, well-maintained retreat just 500 meters from Weligama
                Beach.
              </p>

              <p className="mt-4 text-justify leading-relaxed text-[#57534A]">
                During your stay, your privacy is completely respected. Each
                suite operates independently with no shared indoor spaces while
                the host remains readily available by phone or message whenever
                you need local advice on the best surf breaks, neighborhood
                cafes, or anything around the property.
              </p>

              {/* Quick Host Trust Strip */}
              <div className="mt-7 flex flex-wrap items-center gap-3 pt-6 border-t border-[#E6DFD1]">
                <span className="rounded-full bg-[#FDF4DC] px-3.5 py-1.5 text-xs font-medium text-[#181715]">
                  <strong>Languages:</strong> English &amp; Sinhala
                </span>
                <span className="rounded-full bg-[#F4EFE4] border border-[#E6DFD1] px-3.5 py-1.5 text-xs text-[#57534A]">
                  Local Surf &amp; Cafe Tips
                </span>
                <span className="rounded-full bg-[#F4EFE4] border border-[#E6DFD1] px-3.5 py-1.5 text-xs text-[#57534A]">
                  Direct Phone &amp; Message Support
                </span>
              </div>

              <div className="mt-7">
                <Link
                  href="/#plan-your-stay"
                  className="inline-flex items-center justify-center rounded-full bg-[#F2B84B] hover:bg-[#D99B26] px-6 py-3 text-sm font-medium text-[#181715] transition-colors"
                >
                  Message the Host
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}