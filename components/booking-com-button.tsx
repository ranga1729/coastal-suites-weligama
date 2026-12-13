import Image from "next/image";
import { BOOKING_COM_URL, OTA_PLATFORM_LABELS } from "@/data/data";
import { cn } from "@/lib/utils";

type BookingComButtonProps = {
  className?: string;
};

export default function BookingComButton({ className }: BookingComButtonProps) {
  return (
    <a
      href={BOOKING_COM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex h-12 min-w-0 max-w-full items-center gap-3 rounded-full px-4 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2",
        className
      )}
      aria-label={`Reserve on ${OTA_PLATFORM_LABELS.booking} (opens in a new tab)`}
    >
      <span className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
        <Image
          src="/rental-platforms/booking.png"
          alt=""
          width={28}
          height={28}
          className="size-7 object-contain"
        />
      </span>
      <span className="truncate text-[13px] font-medium">
        {OTA_PLATFORM_LABELS.booking}
      </span>
    </a>
  );
}
