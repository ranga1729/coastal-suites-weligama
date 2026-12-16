import { LucideIcon } from "lucide-react";

export type NavItem = {
  key: string,
  label: string,
  href: string,
}

export type CarouselImage = {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
};

export type AirbnbRoomLink = {
  key: VillaSuite["id"];
  label: string;
  href: string;
};

export type ContactLink = {
  key: "whatsapp" | "email" | "facebook" | "instagram";
  label: string;
  href: string;
  iconSrc: string;
  description?: string;
};

export enum BedType {
  Single = "Single",
  Double = "Double",
  King = "King",
  Queen = "Queen",
}

export type BedComposition = {
  type: BedType;
  quantity: number;
}

export type BathComposition = {
  type: "Attached" | "Outside";
  quantity: number;
}

export type CancellationPolicy = {
  type: "flexible" | "Moderate" | "Strict";
  description: string;
}

export type VillaSuite = {
  id: "room-1" | "room-2" | "room-3";
  code: string;
  name: string;
  level: string;
  levelPosition: string;
  sizeSqm: number;
  beds: BedComposition[];
  bathrooms: BathComposition[];
  guests: number;
  hasKitchen: boolean;
  highlights: string[];
  cancellationPolicy?: CancellationPolicy;
};

export type GalleryCategory = "bedroom" | "bathroom" | "exterior";

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: GalleryCategory;
};

export type PropertyLocation = {
  name: string;
  badge: string;
  address: string;
  coordinatesLabel: string;
  lat: number;
  lng: number;
  embedQuery: string;
  googleMapsUrl: string;
};

export type PropertyContact = {
  phone: string;
  phoneDisplay: string;
  email: string;
};

export type DeveloperCredit = {
  name: string;
  role: string;
  linkedinUrl: string;
  websiteUrl: string;
};

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type ReviewPlatform = "airbnb" | "booking" | "google";

export type GuestReview = {
  id: string;
  name: string;
  country?: string;
  platform: ReviewPlatform;
  rating: number;
  review: string;
  avatarSrc?: string;
};