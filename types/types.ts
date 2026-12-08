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