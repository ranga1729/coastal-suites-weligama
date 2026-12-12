import {
  AirbnbRoomLink,
  CarouselImage,
  ContactLink,
  DeveloperCredit,
  GalleryCategory,
  GalleryPhoto,
  NavItem,
  PropertyContact,
  PropertyLocation,
  VillaSuite,
  BedType,
} from "@/types/types";

export const NavItems: NavItem[] = [
  {
    key: "about",
    label: "About Us",
    href: "/#about",
  },
  {
    key: "gallery",
    label: "Gallery",
    href: "/gallery",
  },
];

export const CarouselImages: CarouselImage[] = [
  {
    src: "/carousel-images/room-overview.jpg",
    alt: "Weligama Bay coastline at golden hour",
    title: "Where the southern swell meets quiet coastal living",
    subtitle: "Three private suites tucked 500 meters from Weligama Beach.",
  },
  {
    src: "/carousel-images/boat.jpg",
    alt: "Private suite veranda opening to tropical garden",
    title: "Sun-drenched rooms with private garden entrances",
    subtitle: "Designed as an unhurried surf and slow-travel base-camp.",
  },
  {
    src: "/carousel-images/outdoor-overview.jpg",
    alt: "Illuminated glass-front suites opening onto a lush tropical garden walkway at twilight",
    title: "Warm lantern light and unhurried tropical evenings",
    subtitle:
      "Three independent glass-fronted suites with private garden access, set back from the bustle of town.",
  },
  {
    src: "/carousel-images/girl-with-surf-board.jpg",
    alt: "Morning surf waves along Weligama shore",
    title: "Dawn sessions on the bay, quiet evenings in the garden",
    subtitle: "Steps from local cafes, reef breaks, and southern Sri Lanka.",
  },
];

export const BOOKING_COM_URL = "https://www.booking.com/Share-cDy8KM";

export const AIRBNB_ROOM_LINKS: AirbnbRoomLink[] = [
  {
    key: "room-1",
    label: "Suite 1 - West Garden Room",
    href: "https://www.airbnb.com/rooms/1801578927283094920?adults=1&s=67&unique_share_id=6d8087aa-901d-4e92-a9dc-24e8d8869a15",
  },
  {
    key: "room-2",
    label: "Suite 2 - Center Sanctuary Room",
    href: "https://www.airbnb.com/rooms/1801578927283094920?adults=1&s=67&unique_share_id=6d8087aa-901d-4e92-a9dc-24e8d8869a15",
  },
  {
    key: "room-3",
    label: "Suite 3 - East Garden Room",
    href: "https://www.airbnb.com/rooms/1801578927283094920?adults=1&s=67&unique_share_id=6d8087aa-901d-4e92-a9dc-24e8d8869a15",
  },
];

// Update these with real account/contact details.
export const WHATSAPP_URL =
  "https://wa.me/94773311686?text=Hi%20Coastal%20Suites.";
export const EMAIL_URL = "mailto:coastalsuitesw@gmail.com";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597214193087";
export const INSTAGRAM_URL = "https://www.instagram.com/coastal_suites_weligama/";

export const PROPERTY_CONTACT: PropertyContact = {
  phone: "+94773311686",
  phoneDisplay: "+94 77 331 1686",
  email: "coastalsuitesw@gmail.com",
};

export const DEVELOPER_CREDIT: DeveloperCredit = {
  name: "Ranga Mudunkotuwa",
  role: "Designed & developed by",
  linkedinUrl: "https://www.linkedin.com/in/rangabandara1729/",
  websiteUrl: "https://rangamudunkotuwa.vercel.app/",
};

export const SOCIAL_LINKS: ContactLink[] = [
  {
    key: "facebook",
    label: "Facebook",
    href: FACEBOOK_URL,
    iconSrc: "/social-media/facebook.png",
    description: "Follow our updates",
  },
  {
    key: "instagram",
    label: "Instagram",
    href: INSTAGRAM_URL,
    iconSrc: "/social-media/instagram.png",
    description: "See life in Weligama",
  },
];

export const DIRECT_CONTACT_LINKS: ContactLink[] = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    href: WHATSAPP_URL,
    iconSrc: "/social-media/whatsapp.png",
    description: "Quick message",
  },
  {
    key: "email",
    label: "Email",
    href: EMAIL_URL,
    iconSrc: "/social-media/email.png",
    description: "Send an enquiry",
  },
];

export const VILLA_SUITES: VillaSuite[] = [
  {
    id: "room-1",
    code: "SUITE 1",
    name: "West Garden Room",
    level: "Ground Level",
    levelPosition: "West Side",
    sizeSqm: 17,
    beds: [{ type: BedType.King, quantity: 1 }],
    bathrooms: [{ type: "Attached", quantity: 1 }],
    guests: 2,
    hasKitchen: true,
    highlights: ["Outdoor mini-kitchen", "Garden access", "Private en-suite"],
    cancellationPolicy: {
      type: "Moderate",
      description: "Free cancellation up to 5 days before check-in.",
    },
  },
  {
    id: "room-2",
    code: "SUITE 2",
    name: "Center Sanctuary Room",
    level: "Ground Level",
    levelPosition: "Center",
    sizeSqm: 22,
    beds: [{ type: BedType.King, quantity: 1 }],
    bathrooms: [{ type: "Attached", quantity: 1 }],
    guests: 2,
    hasKitchen: false,
    highlights: ["Largest suite (22 sqm)", "Garden access", "Private en-suite"],
    cancellationPolicy: {
      type: "Moderate",
      description: "Free cancellation up to 5 days before check-in.",
    },
  },
  {
    id: "room-3",
    code: "SUITE 3",
    name: "East Garden Room",
    level: "Ground Level",
    levelPosition: "East Side",
    sizeSqm: 17,
    beds: [{ type: BedType.King, quantity: 1 }],
    bathrooms: [{ type: "Attached", quantity: 1 }],
    guests: 2,
    hasKitchen: true,
    highlights: ["Outdoor mini-kitchen", "Garden access", "Private en-suite"],
    cancellationPolicy: {
      type: "Moderate",
      description: "Free cancellation up to 5 days before check-in.",
    },
  },
];

export const GalleryCategories: { key: "all" | GalleryCategory; label: string }[] = [
  { key: "all", label: "All Spaces" },
  { key: "bedroom", label: "Bedrooms" },
  { key: "bathroom", label: "Bathrooms" },
  { key: "exterior", label: "Garden & Exterior" },
  // { key: "other", label: "Other" },
];

export const GalleryPhotos: GalleryPhoto[] = [
  {
    id: "bed-1",
    category: "bedroom",
    src: "/gallery/bed.jpeg",
    alt: "King bedroom suite at Coastal Suites Weligama with mosquito net and garden light",
    title: "King garden suite",
    caption: "A/C suite with mosquito-netted king bed and warm evening light.",
  },
  {
    id: "bed-2",
    category: "bedroom",
    src: "/gallery/room-chair.jpg",
    alt: "Suite interior with bed and seating area",
    title: "Restful suite interior",
    caption: "Simple, calm interiors designed for slow coastal stays.",
  },
  {
    id: "bath-1",
    category: "bathroom",
    src: "/gallery/bathroom-entrance.jpg",
    alt: "Private en-suite bathroom entrance",
    title: "Private en-suite entry",
    caption: "Each suite includes its own private bathroom.",
  },
  {
    id: "bath-2",
    category: "bathroom",
    src: "/gallery/bathroom-sink.jpg",
    alt: "Bathroom vanity and sink",
    title: "Clean modern vanity",
    caption: "Fresh towels and practical comforts for beach days.",
  },
  {
    id: "bath-3",
    category: "bathroom",
    src: "/gallery/bathroom-toilet.jpg",
    alt: "Private bathroom interior",
    title: "Private bathroom",
    caption: "Modern, well-maintained en-suite facilities.",
  },
  {
    id: "ext-1",
    category: "exterior",
    src: "/gallery/outdoor.jpeg",
    alt: "Coastal Suites Weligama exterior and tropical garden",
    title: "Tropical garden setting",
    caption: "A quiet green pocket just 500m from Weligama Beach.",
  },
  {
    id: "ext-2",
    category: "exterior",
    src: "/gallery/entrance.jpg",
    alt: "Property entrance at Coastal Suites Weligama",
    title: "Welcome entrance",
    caption: "Independent access and a peaceful neighborhood feel.",
  },
  {
    id: "ext-3",
    category: "exterior",
    src: "/gallery/garden-sitting-area.jpg",
    alt: "Outdoor sitting area in the garden",
    title: "Garden sitting area",
    caption: "A calm spot for coffee, planning surf, or unwinding.",
  },
  {
    id: "ext-4",
    category: "exterior",
    src: "/gallery/garden-sitting-area-2.jpg",
    alt: "Garden seating area surrounded by tropical plants",
    title: "Lush outdoor nook",
    caption: "Tropical greenery around shared outdoor spaces.",
  },
  {
    id: "ext-5",
    category: "exterior",
    src: "/gallery/parking.jpg",
    alt: "Free on-site parking at the property",
    title: "Free on-site parking",
    caption: "Convenient parking inside the property grounds.",
  },
  {
    id: "ext-6",
    category: "exterior",
    src: "/gallery/roof.jpg",
    alt: "Roof and exterior detail of the villa",
    title: "Villa exterior detail",
    caption: "A well-kept coastal home base in southern Sri Lanka.",
  },
];

export const PROPERTY_LOCATION: PropertyLocation = {
  name: "Coastal Suites Weligama",
  address: "No 549/2, Pelena, Weligama, Sri Lanka",
  lat: 5.9617659,
  lng: 80.4322604,
  embedQuery: "Coastal Suites Weligama, Pelena, Weligama, Sri Lanka",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=5.9617659,80.4322604",
  badge: "500m from Weligama Beach",
  coordinatesLabel: "5.9618 N, 80.4323 E",
};
