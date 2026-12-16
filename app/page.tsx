import HomeSection from "@/components/about/home-section";
import VillaFloorplanSection from "@/components/about/villa-floorplan-section";
import WhyChooseSection from "@/components/why-choose-section";
import HostSection from "@/components/host/host-section";
import ReviewSection from "@/components/reviews/review-section";
import MainCtaSection from "@/components/main-cta-section";
import PropertyLocationMap from "@/components/property-location-map.tsx";
import Landing from "@/components/landing";

export default function Home() {
  return (
    <main className="w-full bg-(--bg-canvas) text-(--text-primary)">
      <Landing />
      <HomeSection />
      <WhyChooseSection />
      <VillaFloorplanSection />
      <PropertyLocationMap />
      <HostSection />
      <ReviewSection />
      <MainCtaSection />
    </main>
  );
}
