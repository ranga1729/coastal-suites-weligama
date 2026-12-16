import { OTA_PLATFORM_LABELS } from "@/data/data";
import type { InquiryActionLinks, RoomCombination } from "@/types/availability";
import BookingComButton from "../booking-com-button";
import WhatsAppInquiryButton from "../whatsapp-inquiry-button";
import AirBnbInquiryButton from "../airbnb-inquiry-button";

type AvailabilityInquiryActionsProps = {
  combination: RoomCombination;
  links: InquiryActionLinks;
};

const platformButtonClass = "inline-flex h-11 min-w-0 items-center justify-center gap-2.5 rounded-full border border-(--border-hairline) bg-(--bg-surface) px-4 text-[13px] font-medium text-(--text-primary) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--accent-primary) hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2";

export default function AvailabilityInquiryActions({
  combination,
  links,
}: AvailabilityInquiryActionsProps) {
  return (
    <div className="mt-6 rounded-2xl border border-(--border-hairline) bg-(--bg-canvas) p-5 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-(--accent-botanical)">
            Inquire about this option
          </p>
          <h3 className="mt-1.5 font-serif text-xl font-medium tracking-tight text-(--text-primary) sm:text-2xl">
            Reserve {combination.label}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
            Your dates, guest count, and suite selection are included. Send a quick WhatsApp inquiry for the
            fastest confirmation, or continue on {OTA_PLATFORM_LABELS.booking} / {OTA_PLATFORM_LABELS.airbnb}
            with your details prefilled where supported.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <WhatsAppInquiryButton href={links.whatsappHref} className={platformButtonClass} />
          <BookingComButton href={links.bookingHref} className={platformButtonClass} />
        </div>
      </div>

      <div className="mt-4 border-t border-(--border-hairline) pt-4">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-(--text-muted)">
          {links.airbnbLinks.length > 1
            ? "Airbnb listings for this combination (one per suite)"
            : "Airbnb listing for this suite"}
        </p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {links.airbnbLinks.map((link) => (
            <AirBnbInquiryButton className={platformButtonClass} href={link.href} label={link.label} key={link.suiteId} />
          ))}
        </div>
        {links.airbnbLinks.length > 1 && (
          <p className="mt-3 text-xs leading-relaxed text-(--text-muted)">
            This combination uses multiple suites, so each suite is booked as its own Airbnb listing. The selected
            dates and guest split are prefilled on each link.
          </p>
        )}
      </div>
    </div>
  );
}
