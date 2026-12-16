import VillaFloorplan from "./villa-floorplan";

export default function VillaFloorplanSection() {
  return (
    <section
      id="rooms-setup"
      aria-label="Villa floor plan"
      className="w-full scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-16 text-(--text-primary) sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-340 px-5 sm:px-6 md:px-12">
        <VillaFloorplan />
      </div>
    </section>
  );
}
