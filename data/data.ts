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

/**
 * Capacity figures derived from VILLA_SUITES so availability copy and
 * guest limits stay in sync with the suite data.
 */
export const SUITE_COUNT = VILLA_SUITES.length;
export const GUESTS_PER_SUITE = Math.min(
  ...VILLA_SUITES.map((suite) => suite.guests)
);
export const TOTAL_GUEST_CAPACITY = VILLA_SUITES.reduce(
  (total, suite) => total + suite.guests,
  0
);

export const GalleryCategories: { key: "all" | GalleryCategory; label: string }[] = [
  { key: "all", label: "All Spaces" },
  { key: "bedroom", label: "Bedrooms" },
  { key: "bathroom", label: "Bathrooms" },
  { key: "exterior", label: "Garden & Exterior" },
];

export const GalleryPhotos: GalleryPhoto[] = [
  {
    id: "bed-1",
    category: "bedroom",
    src: "/gallery/bedroom/HPP17754.webp",
    alt: "King bedroom suite interior with bed and seating area at Coastal Suites Weligama",
    title: "King Size Bed",
  },
  {
    id: "bed-2",
    category: "bedroom",
    src: "/gallery/bedroom/HPP17671.webp",
    alt: "King bedroom suite interior with bed and seating area at Coastal Suites Weligama",
    title: "High Quality Pillows for a Restful Sleep",
  },
  {
    id: "bed-3",
    category: "bedroom",
    src: "/gallery/bedroom/HPP17771.webp",
    alt: "King bedroom suite interior with bed and seating area at Coastal Suites Weligama",
    title: "King Size Bed",
  },
  {
    id: "bed-4",
    category: "bedroom",
    src: "/gallery/bedroom/HPP17830.webp",
    alt: "King bedroom suite interior with bed and seating area at Coastal Suites Weligama",
    title: "Restful suite interior",
  },
  {
    id: "bed-5",
    category: "bedroom",
    src: "/gallery/bedroom/HPP17930.webp",
    alt: "King bedroom suite interior with bed and seating area at Coastal Suites Weligama",
    title: "Coffer & Tea maker for a Relaxing Stay",
  },
  {
    id: "bed-6",
    category: "bedroom",
    src: "/gallery/bedroom/HPP17828.webp",
    alt: "King bedroom suite interior with bed and seating area at Coastal Suites Weligama",
    title: "Restful suite interior",
  },
  {
    id: "bed-7",
    category: "bedroom",
    src: "/gallery/bedroom/HPP17801.webp",
    alt: "King bedroom suite interior with bed and seating area at Coastal Suites Weligama",
    title: "Air Conditioned Rooms for Comfort",
  },
  {
    id: "bed-8",
    category: "bedroom",
    src: "/gallery/bedroom/HPP17797.webp",
    alt: "King bedroom suite interior with bed and seating area at Coastal Suites Weligama",
    title: "Air Conditioned Rooms for Comfort",
  },
  {
    id: "bath-1",
    category: "bathroom",
    src: "/gallery/bathroom/HPP17684.webp",
    alt: "Private en-suite bathroom at Coastal Suites Weligama",
    title: "Private en-suite bathroom with shower",
  },
  {
    id: "bath-2",
    category: "bathroom",
    src: "/gallery/bathroom/HPP17691.webp",
    alt: "Private en-suite bathroom at Coastal Suites Weligama",
    title: "Clean towels for a warm bath",
  },
  {
    id: "bath-3",
    category: "bathroom",
    src: "/gallery/bathroom/HPP17686.webp",
    alt: "Private en-suite bathroom at Coastal Suites Weligama",
    title: "Multi-functional shower controller",
  },
  {
    id: "bath-4",
    category: "bathroom",
    src: "/gallery/bathroom/HPP17711.webp",
    alt: "Private en-suite bathroom at Coastal Suites Weligama",
    title: "Multi-functional shower controller",
  },
  {
    id: "bath-5",
    category: "bathroom",
    src: "/gallery/bathroom/HPP17690.webp",
    alt: "Private en-suite bathroom at Coastal Suites Weligama",
    title: "Shampoo and shower gel for a refreshing bath",
  },
  {
    id: "bath-6",
    category: "bathroom",
    src: "/gallery/bathroom/HPP17712.webp",
    alt: "Private en-suite bathroom at Coastal Suites Weligama",
    title: "Private en-suite bathroom view with shower",
  },
  {
    id: "bath-7",
    category: "bathroom",
    src: "/gallery/bathroom/HPP17719.webp",
    alt: "Private en-suite bathroom at Coastal Suites Weligama",
    title: "Private en-suite bathroom with shower",
  },
  {
    id: "bath-8",
    category: "bathroom",
    src: "/gallery/bathroom/HPP17732.webp",
    alt: "Private en-suite bathroom at Coastal Suites Weligama",
    title: "Private en-suite bathroom with shower",
  },
  {
    id: "ext-1",
    category: "exterior",
    src: "/gallery/exterior/HPP17774.webp",
    alt: "Property exterior and garden view at Coastal Suites Weligama",
    title: "Suite exterior with garden access",
  },
  {
    id: "ext-2",
    category: "exterior",
    src: "/gallery/exterior/HPP17786.webp",
    alt: "Property exterior and garden view at Coastal Suites Weligama",
    title: "Suite exterior with garden access",
  },
  {
    id: "ext-3",
    category: "exterior",
    src: "/gallery/exterior/HPP17793.webp",
    alt: "Property exterior and garden view at Coastal Suites Weligama",
    title: "Suite exterior with garden access",
  },
  {
    id: "ext-4",
    category: "exterior",
    src: "/gallery/exterior/HPP17949.webp",
    alt: "Property exterior and garden view at Coastal Suites Weligama",
    title: "Suite exterior with garden access",
  },
  {
    id: "ext-5",
    category: "exterior",
    src: "/gallery/exterior/HPP17965.webp",
    alt: "Property exterior and garden view at Coastal Suites Weligama",
    title: "Suite exterior with garden access",
  },
  {
    id: "ext-6",
    category: "exterior",
    src: "/gallery/exterior/HPP17966.webp",
    alt: "Property exterior and garden view at Coastal Suites Weligama at night",
    title: "Suite exterior with garden access at night",
  },
];

export const PROPERTY_NAME = "Coastal Suites Weligama";

/**
 * Display names for the OTA platforms that power live availability sync.
 */
export const OTA_PLATFORM_LABELS = {
  airbnb: "Airbnb",
  booking: "Booking.com",
} as const;

export const PROPERTY_LOCATION: PropertyLocation = {
  name: PROPERTY_NAME,
  address: "No 549/2, Pelena, Weligama, Sri Lanka",
  lat: 5.9617659,
  lng: 80.4322604,
  embedQuery: "Coastal Suites Weligama, Pelena, Weligama, Sri Lanka",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=5.9617659,80.4322604",
  badge: "500m from Weligama Beach",
  coordinatesLabel: "5.9618 N, 80.4323 E",
};
