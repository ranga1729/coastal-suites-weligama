"use client";

import { useState } from "react";
import { Check, Copy, MapPin } from "lucide-react";
import { GoogleMapsEmbed } from "@next/third-parties/google";
import { PROPERTY_LOCATION } from "@/data/data";

export default function PropertyLocationMap() {
  const [copied, setCopied] = useState(false);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";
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
      aria-label="Location"
      className="w-full border-b border-(--border-hairline) bg-(--bg-canvas) py-16 md:py-24"
    >
      <div className="mx-auto max-w-340 px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-(--accent-botanical)">
            Find us in Weligama
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-(--text-primary) text-balance sm:text-4xl">
            A quiet garden stay, close to the bay.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-(--text-secondary) sm:text-base">
            Tucked in a peaceful coastal neighborhood, just a short walk from
            Weligama Beach and the town&apos;s surf cafes.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-(--border-hairline) bg-(--bg-surface)">
          <div className="relative h-72 w-full bg-(--bg-subtle) sm:h-88">
            {apiKey ? (
              <GoogleMapsEmbed
                apiKey={apiKey}
                height={352}
                width="100%"
                mode="place"
                q={PROPERTY_LOCATION.embedQuery}
                zoom="16"
                style="border:0; width:100%; height:100%; display:block;"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
                <div className="flex size-10 items-center justify-center rounded-full bg-(--accent-botanical-bg) text-(--accent-botanical)">
                  <MapPin className="size-5" aria-hidden="true" />
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-(--accent-botanical)">
                  {PROPERTY_LOCATION.coordinatesLabel}
                </p>
                <p className="max-w-sm text-sm leading-relaxed text-(--text-secondary)">
                  Add <span className="font-mono text-[12px]">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</span> to preview the live map.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between gap-5 border-t border-(--border-hairline) bg-(--bg-canvas) p-5 sm:px-6 md:flex-row md:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-(--accent-botanical-bg) px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-(--accent-botanical)">
                  {PROPERTY_LOCATION.badge}
                </span>
                <span className="font-mono text-xs text-(--text-muted)">
                  {PROPERTY_LOCATION.coordinatesLabel}
                </span>
              </div>

              <p className="mt-2 text-sm font-medium text-(--text-primary) sm:text-base">
                {PROPERTY_LOCATION.address}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyCoordinates}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-(--border-hairline) bg-(--bg-surface) px-4 font-mono text-xs font-medium text-(--text-primary) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--accent-primary) hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas)"
                aria-label={copied ? "Coordinates copied" : "Copy coordinates"}
              >
                {copied ? (
                  <Check className="size-3.5 text-(--accent-botanical)" aria-hidden="true" />
                ) : (
                  <Copy className="size-3.5 text-(--text-muted)" aria-hidden="true" />
                )}
                <span>{copied ? "Copied" : "Copy coordinates"}</span>
              </button>

              <a
                href={PROPERTY_LOCATION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-(--accent-primary) px-5 text-xs font-semibold text-(--text-primary) transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--accent-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas)"
              >
                <span>Open in Google Maps</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
