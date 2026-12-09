import AboutSection from "@/components/about/about-section";
import Hero from "@/components/hero";
import OwnerSection from "@/components/owner/owner-section";

export default function Home() {
  return (
    <main className="w-full bg-(--bg-canvas) text-(--text-primary)">
      <Hero />
      <AboutSection />
      <OwnerSection />
    </main>
  );
}
