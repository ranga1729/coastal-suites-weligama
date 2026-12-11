"use client";

import Image from "next/image";
import { BOOKING_COM_URL } from "@/data/data";
import { cn } from "@/lib/utils";
import AirbnbRoomSelector from "@/components/airbnb-room-selector";

const platformButtonClass =
  "group inline-flex h-12 items-center gap-3 rounded-full border border-white/25 bg-[rgba(252,251,247,0.94)] px-4 text-(--text-primary) shadow-[0_2px_12px_rgba(24,23,21,0.10)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-(--accent-primary) hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

export default function HeroBookingCta({ className }: { className?: string }) {
  return (
    <div
      className={cn("flex flex-col items-start gap-2.5", className)}
      aria-label="Reserve your stay"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FCFBF7]/75">
        Reserve You Suite Now
      </p>

      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={BOOKING_COM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={platformButtonClass}
          aria-label="Reserve on Booking.com (opens in a new tab)"
        >
          <span className="flex size-7 items-center justify-center overflow-hidden rounded-md bg-white">
            <Image
              src="/rental-platforms/booking.png"
              alt=""
              width={28}
              height={28}
              className="size-7 object-contain"
            />
          </span>
          <span className="text-[13px] font-medium">Booking.com</span>
        </a>

        <AirbnbRoomSelector
          buttonClassName={platformButtonClass}
          icon={
            <span className="flex size-7 items-center justify-center overflow-hidden rounded-md">
              <Image
                src="/rental-platforms/airbnb.png"
                alt=""
                width={28}
                height={28}
                className="size-7 object-contain"
              />
            </span>
          }
        />
      </div>
    </div>
  );
}
