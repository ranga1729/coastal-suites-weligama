import { CarouselImage, NavItem } from "@/types/types";

export const NavItems: NavItem[] = [
  {
    key: "gallery",
    label: "Gallery",
    href: "/gallery",
  },
  {
    key: "about",
    label: "About",
    href: "/about",
  },
  {
    key: "blog",
    label: "Blog",
    href: "/blog",
  },
];

export const CarouselImages: CarouselImage[] = [
  {
    src: "/carousel-images/slide_1.jpg",
    alt: "Weligama Bay coastline at golden hour",
    eyebrow: "5.9750° N, 80.4297° E · WELIGAMA BAY",
    title: "Where the southern swell meets quiet coastal living",
    subtitle: "Three private suites tucked 500 meters from Weligama Beach.",
    ctaLabel: "Explore Suites",
    ctaHref: "/suites",
  },
  {
    src: "/carousel-images/slide_2.jpg",
    alt: "Private suite veranda opening to tropical garden",
    eyebrow: "02 · PRIVATE SANCTUARIES",
    title: "Sun-drenched rooms with private garden entrances",
    subtitle: "Designed as an unhurried surf and slow-travel base-camp.",
    ctaLabel: "View Gallery",
    ctaHref: "/gallery",
  },
  {
    src: "/carousel-images/slide_3.jpg",
    alt: "Morning surf waves along Weligama shore",
    eyebrow: "03 · SOUTHERN COAST",
    title: "Dawn sessions on the bay, quiet evenings in the garden",
    subtitle: "Steps from local cafes, reef breaks, and southern Sri Lanka.",
    ctaLabel: "Check Availability",
    ctaHref: "/contact",
  },
];
