import { WHATSAPP_URL } from "@/data/data";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

type WhatsAppButtonProps = {
  className?: string;
  href?: string;
  hideArrow?: boolean;
};

export default function WhatsAppInquiryButton({ className, href, hideArrow }: WhatsAppButtonProps) {
  return (
    <a
      href={href ?? WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex h-12 min-w-0 max-w-full items-center gap-3 rounded-full px-4 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2",
        className
      )}
    >
      <span className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
        <Image
          src="/social-media/whatsapp.png"
          alt=""
          width={28}
          height={28}
          className="size-7 object-contain"
        />
      </span>
      <span className="truncate text-[13px] font-medium">
        WhatsApp inquiry
      </span>
      {hideArrow ?? <ArrowUpRight className="size-3.5 text-(--text-muted)" aria-hidden="true" /> }
    </a>
  )
}