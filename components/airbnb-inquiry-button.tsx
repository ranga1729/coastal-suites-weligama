import Image from "next/image";
import { OTA_PLATFORM_LABELS } from "@/data/data";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

type AirBnbInquiryButtonProps = {
  className?: string;
  href: string;
  label: string
  hideArrow?: boolean;
};

export default function AirBnbInquiryButton({ className, href, hideArrow, label }: AirBnbInquiryButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex h-12 min-w-0 max-w-full items-center gap-3 rounded-full px-4 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2",
        className
      )}
      aria-label={`Reserve on ${OTA_PLATFORM_LABELS.airbnb} (opens in a new tab)`}
    >
      <span className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
        <Image 
          src="/rental-platforms/airbnb.png" 
          alt="" 
          width={24} height={24} 
          className="size-6 object-contain" 
        />
      </span>
      <span className="truncate text-[13px] font-medium">
        {label}
      </span>
      {hideArrow ?? <ArrowUpRight className="size-3.5 text-(--text-muted)" aria-hidden="true" /> }
    </a>
  );
}
