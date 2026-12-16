"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Check, Copy, MapPin } from "lucide-react";
import { PROPERTY_LOCATION } from "@/data/data";
import GoogleMapCanvas from "./google-map-canvas";

const LeafletMapCanvas = dynamic(() => import("./leaflet-map-canvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
      <div className="flex size-10 items-center justify-center rounded-full bg-(--accent-botanical-bg) text-(--accent-botanical)">
        <MapPin className="size-5" aria-hidden="true" />
      </div>
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-(--accent-botanical)">
        Loading map.
      </p>
    </div>
  ),
});

export default function PropertyLocationMap() {
  const [copied, setCopied] = useState(false);

  const rawCoordinates = `${PROPERTY_LOCATION.lat}, ${PROPERTY_LOCATION.lng}`;

  const handleCopyCoordinates = async () => {
    try {
      await navigator.clipboard.writeText(rawCoordinates);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = rawCoordinates;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="location"
      aria-label="Location"
      className="w-full border-b border-(--border-hairline) bg-(--bg-canvas) py-16 md:py-24"
    >
      <div className="mx-auto max-w-340 px-5 sm:px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--accent-botanical)">
            Find us in Weligama
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-balance text-(--text-primary) sm:text-4xl">
            A quiet garden stay, close to the bay.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-(--text-secondary) sm:text-base">
            Tucked in a peaceful coastal neighborhood, just a short walk from
            Weligama Beach and the town&apos;s surf cafes.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-(--border-hairline) bg-(--bg-surface)">
          {/* Map Viewport - Swap to <GoogleMapCanvas /> if needed (see components/google-map-canvas.tsx). */}
          <div className="relative h-72 w-full bg-(--bg-subtle) sm:h-88 md:h-104">
            {/* <LeafletMapCanvas /> */}
            <GoogleMapCanvas />
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-(--border-hairline) bg-(--bg-canvas) p-5 sm:px-6 md:flex-row md:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-(--accent-botanical-bg) px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-(--accent-botanical)">
                  {PROPERTY_LOCATION.badge}
                </span>
                <span className="font-mono text-xs text-(--text-muted)">
                  {PROPERTY_LOCATION.coordinatesLabel}
                </span>
              </div>

              <p className="mt-2 text-sm font-medium leading-relaxed text-(--text-primary) sm:text-base">
                {PROPERTY_LOCATION.address}
              </p>
            </div>

            <div className="grid w-full shrink-0 grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 md:flex md:w-auto md:flex-wrap md:items-center">
              <button
                type="button"
                onClick={handleCopyCoordinates}
                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-(--border-hairline) bg-(--bg-surface) px-4 font-mono text-xs font-medium text-(--text-primary) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--accent-primary) hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas) md:w-auto"
                aria-label={copied ? "Coordinates copied" : "Copy coordinates"}
              >
                {copied ? (
                  <Check
                    className="size-3.5 text-(--accent-botanical)"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy
                    className="size-3.5 text-(--text-muted)"
                    aria-hidden="true"
                  />
                )}
                <span>{copied ? "Copied" : "Copy coordinates"}</span>
              </button>

              <a
                href={PROPERTY_LOCATION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-(--accent-primary) px-5 text-xs font-semibold text-(--text-primary) transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--accent-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas) md:w-auto"
              >
                <span>Open in Google Maps</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
