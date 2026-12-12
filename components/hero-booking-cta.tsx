import { cn } from "@/lib/utils";
import AirbnbButton from "@/components/airbnb-button";
import BookingComButton from "@/components/booking-com-button";

const platformButtonClass =
  "w-full justify-center border border-white/25 bg-[rgba(252,251,247,0.94)] text-(--text-primary) shadow-[0_2px_12px_rgba(24,23,21,0.10)] backdrop-blur-md hover:border-(--accent-primary) hover:bg-white focus-visible:ring-offset-transparent sm:w-auto sm:justify-start";

export default function HeroBookingCta({ className }: { className?: string }) {
  return (
    <div
      className={cn("flex w-full flex-col items-start gap-2 sm:w-auto", className)}
      aria-label="Reserve your stay"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FCFBF7]/80">
        Reserve your suite now
      </p>

      <div className="grid w-full grid-cols-1 gap-2 min-[390px]:grid-cols-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-2.5">
        <BookingComButton className={platformButtonClass} />
        <AirbnbButton className={platformButtonClass} />
      </div>
    </div>
  );
}
