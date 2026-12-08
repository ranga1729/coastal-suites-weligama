import ImageCarousel from "@/components/image-carousel";
import { CarouselImages } from "@/data/data";

export default function Hero() {
  return (
    <section className="relative w-full h-[calc(100dvh-3.5rem)] min-h-150 overflow-hidden bg-[#0F3547]">
      <ImageCarousel images={CarouselImages} autoplay />
    </section>
  );
}