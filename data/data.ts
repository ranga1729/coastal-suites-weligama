import { SuiteId } from "@/types/availability";
import {
  AirbnbRoomLink,
  ContactLink,
  DeveloperCredit,
  NavItem,
  PropertyContact,
  PropertyLocation,
  VillaSuite,
  BedType,
  Feature,
  GuestReview,
} from "@/types/types";
import { Bath, DoorOpen, Maximize2, Snowflake, TreePalm, Waves } from "lucide-react";

export const PROPERTY_NAME = "Coastal Suites Weligama";

export const WHATSAPP_URL = "https://wa.me/94773311686?text=Hi%20Coastal%20Suites.";
export const EMAIL_URL = "mailto:coastalsuitesw@gmail.com";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597214193087";
export const INSTAGRAM_URL = "https://www.instagram.com/coastal_suites_weligama/";

export const OTA_PLATFORM_LABELS = {
  airbnb: "Airbnb",
  booking: "Booking.com",
} as const;

export const BOOKING_COM_URL = "https://www.booking.com/hotel/lk/coastal-suites-weligama.html";

export const AIRBNB_ROOM_LINKS: AirbnbRoomLink[] = [
  {
    key: "room-1",
    label: "Suite 1 - West Garden Room",
    href: "https://www.airbnb.com/rooms/1801568392747410828",
  },
  {
    key: "room-2",
    label: "Suite 2 - Center Sanctuary Room",
    href: "https://www.airbnb.com/rooms/1801575979423114320",
  },
  {
    key: "room-3",
    label: "Suite 3 - East Garden Room",
    href: "https://www.airbnb.com/rooms/1801578927283094920",
  },
];

export const NavItems: NavItem[] = [
  {
    key: "home",
    label: "Home",
    href: "/#home",
  },
  {
    key: "rooms-setup",
    label: "Rooms Setup",
    href: "/#rooms-setup",
  },
  {
    key: "location",
    label: "Location",
    href: "/#location",
  },
  {
    key: "gallery",
    label: "Gallery",
    href: "/gallery",
  },
  {
    key: "plan-your-stay",
    label: "Contact Us",
    href: "/#plan-your-stay",
  },
];

export const PROPERTY_CONTACT: PropertyContact = {
  phone: "+94773311686",
  phoneDisplay: "+94 77 331 1686",
  email: "coastalsuitesw@gmail.com",
};

export const PROPERTY_LOCATION: PropertyLocation = {
  name: PROPERTY_NAME,
  address: "No 57/1, Sangananda Road, Walliwala, Weligama, Sri Lanka",
  lat: 5.9663709,
  lng: 80.4188433,
  embedQuery: "Coastal Suites Weligama, Weligama, Sri Lanka",
  googleMapsUrl: "https://maps.app.goo.gl/9m1PZQUH2QoaFo2F7",
  badge: "500m from Weligama Beach",
  coordinatesLabel: "5.9663709 N, 80.4188433 E",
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

export const SUITE_COUNT = VILLA_SUITES.length;

export const GUESTS_PER_SUITE = Math.min(...VILLA_SUITES.map((suite) => suite.guests));

export const TOTAL_GUEST_CAPACITY = VILLA_SUITES.reduce((total, suite) => total + suite.guests, 0);


export const SUITE_LABELS: Record<SuiteId, string> = {
  "room-1": "Suite 1",
  "room-2": "Suite 2",
  "room-3": "Suite 3",
};

export const FEATURES: Feature[] = [
  {
    icon: Maximize2,
    title: "Spacious suites",
    description:
      "Bright 20–22 sqm rooms with room to unpack, unwind, and settle in comfortably.",
  },
  {
    icon: Snowflake,
    title: "Air-conditioned comfort",
    description:
      "Cool, restful interiors waiting for you after warm Weligama beach days.",
  },
  {
    icon: Bath,
    title: "Private attached bathrooms",
    description:
      "Every suite has its own ensuite bathroom for easy, private routines.",
  },
  {
    icon: DoorOpen,
    title: "Your own garden entrance",
    description:
      "Independent external entry to each suite, with no shared indoor hallways.",
  },
  {
    icon: Waves,
    title: "Walk to the bay",
    description:
      "Just 500m from Weligama Beach, surf breaks, and seaside cafes.",
  },
  {
    icon: TreePalm,
    title: "Calm tropical setting",
    description:
      "A quiet garden pocket tucked away from the busy main road.",
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "review-1",
    name: "Dassanayake",
    country: "Sri Lanka",
    platform: "booking",
    rating: 5,
    review:
      "Had a really nice stay here... The beach is literally just a few minutes away. The whole place is very clean, quiet and relaxing with a beautiful garden. The owner was super friendly and helpful throughout our stay. Food was really good and they even offered us breakfast for free. The bathrooms are spacious and look brand new, with a really nice modern shower where you can adjust different settings and see the water temperature. Overall had a great experience... Would definitely come back again!",
  },
  {
    id: "review-2",
    name: "Althaf",
    country: "Sri Lanka",
    platform: "booking",
    rating: 5,
    review:
      "Peaceful atmosphere, Highly recommended. Comfortable room with extra space.4 mins walking distance to the beach",
  },
  {
    id: "review-3",
    name: "Mudunkotuwa",
    country: "Sri Lanka",
    platform: "booking",
    rating: 5,
    review:
      "The suite was spotless, modern, and very comfortable, with A/C, fast Wi-Fi, and has a small garden common to all three rooms looks very charming from the room. Both the day time and nights are very quite and calming. Also the host, Mr. Madhuka is a fantastic, responsive host. Highly recommended for anyone visiting Weligama!",
  },
  {
    id: "review-4",
    name: "Manuela Sauter",
    country: "Germany",
    platform: "booking",
    rating: 5,
    review:
      "A wonderful place to stay in Weligama! Everything is brand new, spotlessly clean, peaceful and beautifully designed. The family is incredibly kind, welcoming and always willing to accommodate individual needs. Delicious breakfast and a perfect location, with Buddhist monasteries, the beach and everything you need within walking distance. Highly recommended!",
  },
  {
    id: "review-5",
    name: "Julian",
    country: "Germany",
    platform: "booking",
    rating: 5,
    review:
      "I stayed one night . Good value. Super spacious with a Nice little garden, close to the beach. Really Friendly and helpful owner. Clean and comfortable. Awesome big breakfast.",
  },
  {
    id: "review-6",
    name: "Himanka Harun",
    country: "Sri Lanka",
    platform: "google",
    rating: 5,
    review:
      "Great place for a stay if you are visiting down south",
  },
  {
    id: "review-7",
    name: "Ganatheepan Mohan",
    country: "Sri Lanka",
    platform: "google",
    rating: 5,
    review:
      "It's was a fantastic option for the price and had a fantastic view",
  },
  {
    id: "review-8",
    name: "Yasindu Lakshan Handapangoda",
    country: "Sri Lanka",
    platform: "google",
    rating: 5,
    review:
      "Best place ever ! Very clean and cozy rooms . Best service  ever . Good food and overall best Experience I've had in a while .will come again for sure !",
  },
  {
    id: "review-9",
    name: "Yasindu Lakshan Handapangoda",
    country: "Sri Lanka",
    platform: "google",
    rating: 5,
    review: "Fantastic .Warm Welcome.Queen size bed with Modern Bathroom.Good Break fast.Will come again",
  },
  {
    id: "review-10",
    name: "Jess PF",
    country: "Sri Lanka",
    platform: "google",
    rating: 5,
    review: "If you’re looking for a place that feels like home, this is it! So much love and attention to every little detail. A beautiful room and such a warm welcome. We absolutely recommend it!",
  },
];