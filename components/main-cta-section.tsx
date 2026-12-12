import Image from "next/image";
import {
  DIRECT_CONTACT_LINKS,
  SOCIAL_LINKS,
} from "@/data/data";
import type { ContactLink } from "@/types/types";
import AirbnbButton from "@/components/airbnb-button";
import BookingComButton from "@/components/booking-com-button";

const platformButtonClass =
  "w-full justify-center border border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) hover:border-(--accent-primary) hover:bg-white focus-visible:ring-offset-(--bg-subtle) sm:w-auto sm:justify-start";

function ContactIconLink({ item }: { item: ContactLink }) {
  const external = item.href.startsWith("http");
  return (
    <a
      href={item.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={item.label}
      className="group flex min-h-11 min-w-24 flex-col items-center justify-center gap-2 rounded-2xl px-3 py-3 text-center transition-colors duration-200 hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-subtle)"
    >
      <span className="flex size-12 items-center justify-center rounded-full border border-(--border-hairline) bg-(--bg-surface) transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-(--accent-primary) group-hover:bg-white">
        <Image
          src={item.iconSrc}
          alt=""
          width={26}
          height={26}
          className="size-6.5 object-contain"
        />
      </span>
      <span className="text-[13px] font-medium leading-none text-(--text-primary)">
        {item.label}
      </span>
      {item.description ? (
        <span className="text-[11px] leading-none text-(--text-muted)">
          {item.description}
        </span>
      ) : null}
    </a>
  );
}

export default function MainCtaSection() {
  return (
    <section
      id="plan-your-stay"
      aria-label="Plan your stay"
      className="mx-auto max-w-360 scroll-mt-24 px-4 py-10 sm:px-8 md:py-16 lg:px-12"
    >
      <div className="rounded-3xl border border-(--border-hairline) bg-(--bg-subtle) px-5 py-8 sm:px-10 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--accent-botanical)">
              Plan your stay
            </p>
            <h2 className="mt-3 max-w-xl font-serif text-3xl font-medium leading-[1.1] tracking-tight text-balance text-(--text-primary) sm:text-4xl">
              Ready to plan your stay in Weligama?
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-(--text-secondary) sm:text-base">
              Reserve your dates on the platform you trust, or message the host
              directly for a quick answer.
            </p>

            <div className="mt-7 grid w-full grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center">
              <BookingComButton className={platformButtonClass} />
              <AirbnbButton className={platformButtonClass} />
            </div>
          </div>

          <div className="grid gap-8 border-t border-(--border-hairline) pt-8 sm:grid-cols-2 sm:gap-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div className="flex flex-col items-center justify-start text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-(--text-muted)">
                Prefer to ask first?
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-(--text-primary)">
                Message the host
              </h3>
              <div className="mt-4 flex flex-wrap items-start justify-center gap-2 sm:gap-3">
                {DIRECT_CONTACT_LINKS.map((item) => (
                  <ContactIconLink key={item.key} item={item} />
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-start text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-(--text-muted)">
                See more of the coast
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-(--text-primary)">
                Follow along
              </h3>
              <div className="mt-4 flex flex-wrap items-start justify-center gap-2 sm:gap-3">
                {SOCIAL_LINKS.map((item) => (
                  <ContactIconLink key={item.key} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
