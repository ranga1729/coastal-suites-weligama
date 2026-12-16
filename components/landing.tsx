import ImageCarousel from "@/components/image-carousel";
import { CarouselImages } from "@/data/images";

export default function Landing() {
  return (
    <section
      id="hero"
      className="relative min-h-svh w-full scroll-mt-24 overflow-hidden bg-(--bg-subtle)"
      aria-label="Coastal Suites hero"
    >
      <ImageCarousel images={CarouselImages} autoplay />
    </section>
  );
}