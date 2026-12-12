"use client";

import { MapPin } from "lucide-react";
import { GoogleMapsEmbed } from "@next/third-parties/google";
import { PROPERTY_LOCATION } from "@/data/data";

export default function GoogleMapCanvas() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

  if (!apiKey) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
        <div className="flex size-10 items-center justify-center rounded-full bg-(--accent-botanical-bg) text-(--accent-botanical)">
          <MapPin className="size-5" aria-hidden="true" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-(--accent-botanical)">
          {PROPERTY_LOCATION.coordinatesLabel}
        </p>
        <p className="max-w-sm text-sm leading-relaxed text-(--text-secondary)">
          Add{" "}
          <span className="font-mono text-[12px]">
            NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
          </span>{" "}
          to preview the live map.
        </p>
      </div>
    );
  }

  return (
    <GoogleMapsEmbed
      apiKey={apiKey}
      height={352}
      width="100%"
      mode="place"
      q={PROPERTY_LOCATION.embedQuery}
      zoom="16"
      style="border:0; width:100%; height:100%; display:block;"
    />
  );
}