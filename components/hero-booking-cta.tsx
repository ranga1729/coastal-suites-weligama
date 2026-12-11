"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { AIRBNB_ROOM_LINKS, BOOKING_COM_URL } from "@/data/data";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

const platformButtonClass =
  "group inline-flex h-13 min-w-[168px] items-center justify-between gap-3 rounded-full border border-[var(--border-hairline)] bg-[rgba(252,251,247,0.96)] px-4 py-2 text-[var(--text-primary)] shadow-[0_1px_0_rgba(24,23,21,0.04)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

export default function HeroBookingCta({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-3",
        className,
      )}
      aria-label="Reserve your stay"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FCFBF7]/78">
        Reserve your stay
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={BOOKING_COM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={platformButtonClass}
          aria-label="Reserve on Booking.com (opens in a new tab)"
        >
          <span className="flex items-center">
            <Image
              src="/icons/booking-com.svg"
              alt="Booking.com"
              width={118}
              height={28}
              className="h-6 w-auto"
            />
          </span>
          <ArrowUpRight
            className="size-4 shrink-0 text-(--text-muted) transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--accent-hover)"
            aria-hidden="true"
          />
        </a>

        <Popover>
          <PopoverTrigger asChild>
            <button
              type="button"
              className={platformButtonClass}
              aria-label="Reserve on Airbnb"
            >
              <span className="flex items-center">
                <Image
                  src="/icons/airbnb.svg"
                  alt="Airbnb"
                  width={96}
                  height={28}
                  className="h-6 w-auto"
                />
              </span>
              <ChevronDown
                className="size-4 shrink-0 text-(--text-muted) transition-transform duration-200 group-hover:text-(--accent-hover) group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </button>
          </PopoverTrigger>

          <PopoverContent
            align="start"
            sideOffset={10}
            className="w-[min(20rem,calc(100vw-2.5rem))] rounded-2xl border-(--border-hairline) bg-(--bg-surface) p-4 text-(--text-primary) shadow-[0_12px_32px_rgba(24,23,21,0.10)] ring-0"
          >
            <PopoverHeader className="gap-1.5">
              <PopoverTitle className="font-serif text-[1.35rem] font-medium leading-none tracking-tight text-(--text-primary)">
                Choose a suite on Airbnb
              </PopoverTitle>
              <PopoverDescription className="text-[13px] leading-relaxed text-(--text-secondary)">
                Each suite has its own listing. Pick the room you’d like to reserve.
              </PopoverDescription>
            </PopoverHeader>

            <div className="flex flex-col gap-2">
              {AIRBNB_ROOM_LINKS.map((room) => (
                <a
                  key={room.key}
                  href={room.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-(--border-hairline) bg-(--bg-canvas) px-3.5 py-3 text-sm font-medium text-(--text-primary) transition-colors duration-200 hover:border-(--accent-primary) hover:bg-(--accent-tint) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
                >
                  <span>{room.label}</span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-(--text-muted) transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--accent-hover)"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <p className="max-w-md text-xs leading-relaxed text-[#FCFBF7]/62">
        Booking.com for all suites. Airbnb for individual room listings.
      </p>
    </div>
  );
}
