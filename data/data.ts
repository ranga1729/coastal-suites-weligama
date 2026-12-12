import {
  AirbnbRoomLink,
  BedType,
  CarouselImage,
  ContactLink,
  DeveloperCredit,
  GalleryCategory,
  GalleryPhoto,
  NavItem,
  PropertyContact,
  PropertyLocation,
  VillaSuite,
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
    label: "Suite 1 · West Garden Room",
    href: "https://www.airbnb.com/rooms/1801578927283094920?adults=1&s=67&unique_share_id=6d8087aa-901d-4e92-a9dc-24e8d8869a15",
  },
  {
    key: "room-2",
    label: "Suite 2 · Center Sanctuary Room",
    href: "https://www.airbnb.com/rooms/1801578927283094920?adults=1&s=67&unique_share_id=6d8087aa-901d-4e92-a9dc-24e8d8869a15",
  },
  {
    key: "room-3",
    label: "Suite 3 · East Garden Room",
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
    highlights: [
      "Air Conditioning",
      "Private En-Suite Bathroom",
      "King-Size Bed",
      "Private Mini-Kitchen",
      "Mini-Fridge & Hair Dryer",
      "Free High-Speed Wi-Fi",
      "In-room Coffee & Tea Station",
      "In-Room Breakfast Option"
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
    highlights: [
      "Air Conditioning",
      "Private En-Suite Bathroom",
      "King-Size Bed",
      "Mini-Fridge & Hair Dryer",
      "Free High-Speed Wi-Fi",
      "In-room Coffee & Tea Station",
      "In-Room Breakfast Option"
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
    highlights: [
      "Air Conditioning",
      "Private En-Suite Bathroom",
      "King-Size Bed",
      "Private Mini-Kitchen",
      "Mini-Fridge & Hair Dryer",
      "Free High-Speed Wi-Fi",
      "In-room Coffee & Tea Station",
      "In-Room Breakfast Option"
    ],
    cancellationPolicy: {
      type: "flexible",
      description: "Free cancellation up to 24 hours before check-in."
    }
  },
];

export const GalleryCategories: { key: "all" | GalleryCategory; label: string }[] = [
  { key: "all", label: "All Spaces" },
  { key: "bedroom", label: "Bedroom" },
  { key: "bathroom", label: "Bathroom" },
  { key: "exterior", label: "Exterior" },
  { key: "other", label: "Other" },
];

export const GalleryPhotos: GalleryPhoto[] = [
  // 1. BEDROOM
  {
    id: "bed-1",
    src: "/gallery/bedroom/HPP17754.webp",
    alt: "Sunlit king-size bed dressed in crisp white linens inside a private suite",
    title: "Sunlit King Sanctuary",
    caption: "Plush king-size bedding with soft natural daylight and garden views.",
    category: "bedroom",
  },
  {
    id: "bed-2",
    src: "/gallery/bedroom/HPP17671.webp",
    alt: "Air-conditioned suite interior with warm minimalist finishes",
    title: "Cool Coastal Calm",
    caption: "Individually controlled air conditioning and uncluttered coastal interiors.",
    category: "bedroom",
  },
  {
    id: "bed-3",
    src: "/gallery/bedroom/HPP17771.webp",
    alt: "Bedside lighting and natural wood textures in the sleeping area",
    title: "Unhurried Evenings",
    caption: "Warm ambient lighting designed for restful nights after dawn surf sessions.",
    category: "bedroom",
  },
  {
    id: "bed-4",
    src: "/gallery/bedroom/HPP17830.webp",
    alt: "Glass doorway opening from the bedroom toward the tropical garden",
    title: "Indoor–Outdoor Flow",
    caption: "Direct step-out access to your private garden terrace with zero shared hallways.",
    category: "bedroom",
  },
  
  {
    id: "bed-6",
    src: "/gallery/bedroom/HPP17828.webp",
    alt: "Glass doorway opening from the bedroom toward the tropical garden",
    title: "Indoor–Outdoor Flow",
    caption: "Direct step-out access to your private garden terrace with zero shared hallways.",
    category: "bedroom",
  },
  {
    id: "bed-7",
    src: "/gallery/bedroom/HPP17801.webp",
    alt: "Glass doorway opening from the bedroom toward the tropical garden",
    title: "Indoor–Outdoor Flow",
    caption: "Direct step-out access to your private garden terrace with zero shared hallways.",
    category: "bedroom",
  },
  {
    id: "bed-8",
    src: "/gallery/bedroom/HPP17930.webp",
    alt: "Glass doorway opening from the bedroom toward the tropical garden",
    title: "Indoor–Outdoor Flow",
    caption: "Direct step-out access to your private garden terrace with zero shared hallways.",
    category: "bedroom",
  },
  {
    id: "bed-5",
    src: "/gallery/bedroom/HPP17797.webp",
    alt: "Glass doorway opening from the bedroom toward the tropical garden",
    title: "Indoor–Outdoor Flow",
    caption: "Direct step-out access to your private garden terrace with zero shared hallways.",
    category: "bedroom",
  },

  // 2. BATHROOM
  {
    id: "bath-1",
    src: "/gallery/bathroom/HPP17684.webp",
    alt: "Modern private en-suite bathroom with walk-in rain shower",
    title: "Private En-Suite Bath",
    caption: "Spotless, modern en-suite bathroom attached exclusively to your suite.",
    category: "bathroom",
  },
  {
    id: "bath-2",
    src: "/gallery/bathroom/HPP17691.webp",
    alt: "Walk-in rain shower with clean tiled finishes",
    title: "Post-Surf Rain Shower",
    caption: "Spacious walk-in shower to rinse off salt and sand after Weligama Bay.",
    category: "bathroom",
  },
  {
    id: "bath-3",
    src: "/gallery/bathroom/HPP17686.webp",
    alt: "Minimalist bathroom vanity, mirror, and fresh towels",
    title: "Clean Architectural Vanity",
    caption: "Fresh towels, hair dryer, and thoughtful daily essentials ready on arrival.",
    category: "bathroom",
  },
  {
    id: "bath-4",
    src: "/gallery/bathroom/HPP17711.webp",
    alt: "Bright natural ventilation and crisp fixtures inside the en-suite",
    title: "Airy & Well-Lit",
    caption: "Bright, well-ventilated design keeping the space fresh throughout your stay.",
    category: "bathroom",
  },
  {
    id: "bath-5",
    src: "/gallery/bathroom/HPP17690.webp",
    alt: "Bright natural ventilation and crisp fixtures inside the en-suite",
    title: "Airy & Well-Lit",
    caption: "Bright, well-ventilated design keeping the space fresh throughout your stay.",
    category: "bathroom",
  },
  {
    id: "bath-6",
    src: "/gallery/bathroom/HPP17712.webp",
    alt: "Bright natural ventilation and crisp fixtures inside the en-suite",
    title: "Airy & Well-Lit",
    caption: "Bright, well-ventilated design keeping the space fresh throughout your stay.",
    category: "bathroom",
  },
  {
    id: "bath-7",
    src: "/gallery/bathroom/HPP17719.webp",
    alt: "Bright natural ventilation and crisp fixtures inside the en-suite",
    title: "Airy & Well-Lit",
    caption: "Bright, well-ventilated design keeping the space fresh throughout your stay.",
    category: "bathroom",
  },
  {
    id: "bath-8",
    src: "/gallery/bathroom/HPP17732.webp",
    alt: "Bright natural ventilation and crisp fixtures inside the en-suite",
    title: "Airy & Well-Lit",
    caption: "Bright, well-ventilated design keeping the space fresh throughout your stay.",
    category: "bathroom",
  },

  // 3. EXTERIOR
  {
    id: "ext-1",
    src: "/gallery/exterior/HPP17773.webp",
    alt: "Glass-fronted suites opening onto a lush tropical garden walkway",
    title: "Garden Villa Facade",
    caption: "Three independent ground-level suites framed by tropical southern greenery.",
    category: "exterior",
  },
  {
    id: "ext-2",
    src: "/gallery/exterior/HPP17774.webp",
    alt: "Warm lantern lighting along the garden pathway at dusk",
    title: "Twilight Lantern Glow",
    caption: "Soft evening lighting across the shared exterior grounds.",
    category: "exterior",
  },
  {
    id: "ext-3",
    src: "/gallery/exterior/HPP17786.webp",
    alt: "Dedicated external entrance to a private suite",
    title: "Private External Entrances",
    caption: "Each suite has its own outdoor entry for complete boutique privacy.",
    category: "exterior",
  },
  {
    id: "ext-4",
    src: "/gallery/exterior/HPP17793.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "exterior",
  },
  {
    id: "ext-5",
    src: "/gallery/exterior/HPP17949.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "exterior",
  },
  {
    id: "ext-6",
    src: "/gallery/exterior/HPP17965.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "exterior",
  },
  {
    id: "ext-7",
    src: "/gallery/exterior/HPP17966.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "exterior",
  },
  {
    id: "ext-8",
    src: "/gallery/exterior/HPP17943.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "exterior",
  },

  // 4. other
  {
    id: "other-1",
    src: "/gallery/other/HPP17804.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "other",
  },
  {
    id: "other-2",
    src: "/gallery/other/HPP17934.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "other",
  },
  {
    id: "other-3",
    src: "/gallery/other/HPP17810.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "other",
  },
  {
    id: "other-4",
    src: "/gallery/other/HPP17817.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "other",
  },
  {
    id: "other-5",
    src: "/gallery/other/HPP17831.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "other",
  },
  {
    id: "other-6",
    src: "/gallery/other/HPP17924.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "other",
  },
  {
    id: "other-7",
    src: "/gallery/other/HPP18019.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "other",
  },
  {
    id: "other-8",
    src: "/gallery/other/HPP18016.webp",
    alt: "Quiet coastal neighborhood setting 500 meters from Weligama Beach",
    title: "500m to Weligama Bay",
    caption: "Tucked in a peaceful residential pocket just a 6-minute walk from the surf.",
    category: "other",
  },
];

export const PROPERTY_LOCATION: PropertyLocation = {
  name: "Coastal Suites Weligama",
  badge: "500M TO WELIGAMA BAY",
  address: "57/1, Sangananda Mawatha, Walliwala, Weligama",
  coordinatesLabel: "5.9663709° N, 80.4188433° E",
  lat: 5.9663709,
  lng: 80.4188433,
  // Use "Coastal Suites Weligama, Sri Lanka" once your Google Business Profile is live,
  // or exact decimal coordinates "5.9663709,80.4188433" so the pin lands on your exact gate.
  embedQuery: "5.9663709, 80.4188433",
  googleMapsUrl: "https://maps.app.goo.gl/bVVrKpAQu8zzd5wx8",
};