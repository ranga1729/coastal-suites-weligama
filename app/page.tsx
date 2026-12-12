import AboutSection from "@/components/about/about-section";
import Hero from "@/components/hero";
import HostSection from "@/components/host/host-section";
import MainCtaSection from "@/components/main-cta-section";
import PropertyLocationMap from "@/components/property-location-map.tsx";

export default function Home() {
  return (
    <main className="w-full bg-(--bg-canvas) text-(--text-primary)">
      <Hero />
      <AboutSection />
      <PropertyLocationMap />
      <HostSection />
      <MainCtaSection />
    </main>
  );
}
