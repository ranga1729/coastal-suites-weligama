import AboutSection from "@/components/about/about-section";
import Hero from "@/components/hero";
import HostSection from "@/components/host/host-section";
import MainCtaSection from "@/components/main-cta-section";

export default function Home() {
  return (
    <main className="w-full bg-(--bg-canvas) text-(--text-primary)">
      <Hero />
      <AboutSection />
      <HostSection />
      <MainCtaSection />
    </main>
  );
}
