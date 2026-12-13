"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { AIRBNB_ROOM_LINKS, OTA_PLATFORM_LABELS } from "@/data/data";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

type AirbnbRoomSelectorProps = {
  className?: string;
  buttonClassName: string;
  icon: ReactNode;
};

export default function AirbnbRoomSelector({
  className,
  buttonClassName,
  icon,
}: AirbnbRoomSelectorProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(buttonClassName, className)}
          aria-label={`Reserve on ${OTA_PLATFORM_LABELS.airbnb} - choose a suite`}
        >
          {icon}
          <span className="flex min-w-0 items-center gap-1.5 text-[13px] font-medium text-(--text-primary)">
            <span className="truncate">{OTA_PLATFORM_LABELS.airbnb}</span>
            <ChevronDown
              className="size-3.5 shrink-0 text-(--text-muted) transition-transform duration-200 group-data-[state=open]:rotate-180"
              aria-hidden="true"
            />
          </span>
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        side="bottom"
        avoidCollisions
        collisionPadding={16}
        sideOffset={10}
        className="z-60 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-(--border-hairline) bg-[rgba(252,251,247,0.98)] p-3 text-(--text-primary) shadow-[0_10px_30px_rgba(24,23,21,0.10)] ring-0 backdrop-blur-md"
      >
        <PopoverHeader className="gap-1 px-1 pb-1">
          <PopoverTitle className="text-[13px] font-medium tracking-wide text-(--text-primary)">
            Choose a suite
          </PopoverTitle>
          <PopoverDescription className="text-xs leading-relaxed text-(--text-secondary)">
            {OTA_PLATFORM_LABELS.airbnb} has a separate listing for each suite.
          </PopoverDescription>
        </PopoverHeader>

        <div className="flex flex-col">
          {AIRBNB_ROOM_LINKS.map((room) => (
            <a
              key={room.key}
              href={room.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-(--text-primary) transition-colors duration-150 hover:bg-(--bg-subtle) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-inset"
            >
              <span className="leading-snug">{room.label}</span>
              <ArrowUpRight
                className="size-3.5 shrink-0 text-(--text-muted) transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-(--accent-hover)"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
