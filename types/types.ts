export type NavItem = {
  key: string,
  label: string,
  href: string,
}

export type CarouselImage = {
  src: string;
  alt: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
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
  kitchenNote: string;
  entranceNote: string;
  highlights: string[];
  cancellationPolicy?: CancellationPolicy;
};