// components/leaflet-map-canvas.tsx
"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { PROPERTY_LOCATION } from "@/data/data";

export default function LeafletMapCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Extra guard if Fast Refresh aborts before the previous cleanup runs
    const leafletNode = container as HTMLDivElement & {
      _leaflet_id?: number;
    };
    if (leafletNode._leaflet_id != null) {
      delete leafletNode._leaflet_id;
      container.replaceChildren();
    }

    const { lat, lng } = PROPERTY_LOCATION;

    const map = L.map(container, {
      center: [lat, lng],
      zoom: 16,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Custom divIcon avoids Next.js/Turbopack breaking Leaflet's default PNG icon paths
    const pinIcon = L.divIcon({
      className: "coastal-suites-map-pin",
      html: `<span style="display:block;width:20px;height:20px;border-radius:9999px;background:#3E6359;border:3px solid #FCFBF7;box-shadow:0 2px 8px rgba(24,23,21,0.3);"></span>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
      popupAnchor: [0, -10],
    });

    const popupContent = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = "Coastal Suites Weligama";
    popupContent.appendChild(title);
    popupContent.appendChild(document.createElement("br"));
    popupContent.appendChild(document.createTextNode(PROPERTY_LOCATION.badge));

    L.marker([lat, lng], { icon: pinIcon }).addTo(map).bindPopup(popupContent);

    return () => {
      map.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Map showing Coastal Suites Weligama location"
      className="h-full w-full"
    />
  );
}