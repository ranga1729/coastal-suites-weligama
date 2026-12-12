import Image from "next/image";
import AirbnbRoomSelector from "@/components/airbnb-room-selector";
import { cn } from "@/lib/utils";

type AirbnbButtonProps = {
  className?: string;
};

export default function AirbnbButton({ className }: AirbnbButtonProps) {
  return (
    <AirbnbRoomSelector
      buttonClassName={cn(
        "group inline-flex h-12 min-w-0 max-w-full items-center gap-3 rounded-full px-4 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2",
        className
      )}
      icon={
        <span className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-md">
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
  );
}
