"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { PROPERTY_LOCATION } from "@/data/data";

const propertyPinIcon = L.divIcon({
  className: "",
  iconSize: [36, 44],
  iconAnchor: [18, 44],
  popupAnchor: [0, -40],
  html: `
    <div style="position:relative;width:36px;height:44px;display:flex;align-items:center;justify-content:center;">
      <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 1C9.163 1 2 8.163 2 17C2 28.25 18 43 18 43C18 43 34 28.25 34 17C34 8.163 26.837 1 18 1Z" fill="#F2B84B" stroke="#181715" stroke-width="2"/>
        <circle cx="18" cy="17" r="6" fill="#181715"/>
      </svg>
    </div>
  `,
});

export default function LeafletMapCanvas() {
  const position: [number, number] = [
    PROPERTY_LOCATION.lat,
    PROPERTY_LOCATION.lng,
  ];

  return (
    <MapContainer
      center={position}
      zoom={16}
      scrollWheelZoom={false}
      className="z-0 h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position} icon={propertyPinIcon}>
        <Popup>
          <div className="text-xs leading-snug">
            <p className="font-semibold text-[#181715]">
              {PROPERTY_LOCATION.name}
            </p>
            <p className="mt-0.5 text-[#57534A]">
              {PROPERTY_LOCATION.address}
            </p>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
}