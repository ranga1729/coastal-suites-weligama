import { BedType, CarouselImage, NavItem } from "@/types/types";
import { VillaSuite } from "@/types/types";

export const NavItems: NavItem[] = [
    {
    key: "about",
    label: "About Us",
    href: "/#about",
  },
  {
    key: "gallery",
    label: "Gallery",
    href: "/#gallery",
  },
  {
    key: "blog",
    label: "Blog",
    href: "/blog",
  },
];

export const CarouselImages: CarouselImage[] = [
  {
    src: "/carousel-images/room-overview.jpg",
    alt: "Weligama Bay coastline at golden hour",
    eyebrow: "5.9750° N, 80.4297° E · WELIGAMA BAY",
    title: "Where the southern swell meets quiet coastal living",
    subtitle: "Three private suites tucked 500 meters from Weligama Beach.",
    ctaLabel: "Explore Suites",
    ctaHref: "/suites",
  },
  {
    src: "/carousel-images/boat.jpg",
    alt: "Private suite veranda opening to tropical garden",
    eyebrow: "02 · PRIVATE SANCTUARIES",
    title: "Sun-drenched rooms with private garden entrances",
    subtitle: "Designed as an unhurried surf and slow-travel base-camp.",
    ctaLabel: "View Gallery",
    ctaHref: "/gallery",
  },
  {
    src: "/carousel-images/outdoor-overview.jpg",
    alt: "Illuminated glass-front suites opening onto a lush tropical garden walkway at twilight",
    eyebrow: "03 · TWILIGHT SANCTUARY",
    title: "Warm lantern light and unhurried tropical evenings",
    subtitle:
      "Three independent glass-fronted suites with private garden access, set back from the bustle of town.",
    ctaLabel: "Discover the Villa",
    ctaHref: "/#about",
  },
  {
    src: "/carousel-images/girl-with-surf-board.jpg",
    alt: "Morning surf waves along Weligama shore",
    eyebrow: "03 · SOUTHERN COAST",
    title: "Dawn sessions on the bay, quiet evenings in the garden",
    subtitle: "Steps from local cafes, reef breaks, and southern Sri Lanka.",
    ctaLabel: "Check Availability",
    ctaHref: "/contact",
  },
];

export const VILLA_SUITES: VillaSuite[] = [
  {
    id: "room-1",
    code: "SUITE 1",
    name: "West Garden Room",
    level: "Ground Level",
    levelPosition: "Outer Wing",
    sizeSqm: 25,
    beds: [
      {
        type: BedType.King,
        quantity: 1
      },
    ],
    bathrooms: [
      {
        type: "Attached",
        quantity: 1
      }
    ],
    guests: 2,
    hasKitchen: true,
    kitchenNote: "Includes private outdoor kitchen",
    entranceNote: "Dedicated external garden entrance · No shared hallways",
    highlights: [
      "Air Conditioning",
      "Private Bathroom",
      "King-Size Bed",
      "Private Mini-Kitchen",
      "Free High-Speed Wi-Fi",
      "Coffee & Tea Station",
    ],
    cancellationPolicy: {
      type: "flexible",
      description: "Free cancellation up to 24 hours before check-in."
    }
  },
  {
    id: "room-2",
    code: "SUITE 2",
    name: "Center Sanctuary Room",
    level: "Ground Level",
    levelPosition: "Middle Wing",
    sizeSqm: 22,
    beds: [
      {
        type: BedType.King,
        quantity: 1
      }
    ],
    bathrooms: [
      {
        type: "Attached",
        quantity: 1
      }
    ],
    guests: 2,
    hasKitchen: false,
    kitchenNote: "Sleeping sanctuary (no kitchen)",
    entranceNote: "Dedicated external garden entrance · No shared hallways",
    highlights: [
      "Air Conditioning",
      "Private En-Suite Bathroom",
      "King-Size Bed",
      "Mini-Fridge & Hair Dryer",
      "Free High-Speed Wi-Fi",
      "In-Room Breakfast Option",
    ],
    cancellationPolicy: {
      type: "flexible",
      description: "Free cancellation up to 24 hours before check-in."
    }
  },
  {
    id: "room-3",
    code: "SUITE 3",
    name: "East Garden Room",
    level: "Ground Level",
    levelPosition: "Outer Wing",
    sizeSqm: 20,
    beds: [
      {
        type: BedType.King,
        quantity: 1
      }
    ],
    bathrooms: [
      {
        type: "Attached",
        quantity: 1
      }
    ],
    guests: 2,
    hasKitchen: true,
    kitchenNote: "Includes private mini-kitchen",
    entranceNote: "Dedicated external garden entrance · No shared hallways",
    highlights: [
      "Air Conditioning",
      "Private En-Suite Bathroom",
      "King-Size Bed",
      "Private Mini-Kitchen",
      "Free High-Speed Wi-Fi",
      "Garden View",
    ],
    cancellationPolicy: {
      type: "flexible",
      description: "Free cancellation up to 24 hours before check-in."
    }
  },
];