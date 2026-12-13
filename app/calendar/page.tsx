import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import AvailabilityWorkspace from "@/components/availability/availability-workspace";
import AvailabilityWorkspaceSkeleton from "@/components/availability/availability-workspace-skeleton";
import { toPropertyIsoDate } from "@/lib/availability-date";
import { getAllSuitesAvailability } from "@/lib/ical-service";

export const metadata: Metadata = {
  title: "Suite Availability | Coastal Suites Weligama",
  description:
    "Check live availability across Suite 1, Suite 2, and Suite 3 at Coastal Suites Weligama. Search dates for 1 to 6 guests, synced with Airbnb and Booking.com.",
};

export default function AvailabilityPage() {
  return (
    <main className="min-h-screen w-full bg-(--bg-canvas) text-(--text-primary)">
      {/* Editorial Header */}
      <section className="mx-auto max-w-340 px-4 pt-[calc(var(--header-h)+1.25rem)] pb-8 sm:px-8 md:pt-[calc(var(--header-h)+2rem)] md:pb-10 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-(--accent-botanical-bg) px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-(--accent-botanical)">
              LIVE AVAILABILITY · 3 PRIVATE SUITES
            </span>
            <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-(--text-primary) sm:text-5xl">
              Check open dates across our suites.
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-(--text-secondary) sm:text-base">
            Browse real-time availability synced with Airbnb and Booking.com, or
            enter your dates and party size to find the right suite combination.
          </p>
        </div>
      </section>

      {/* Interactive Search, Tabs & Summary Workspace */}
      <section className="mx-auto max-w-340 px-4 pb-20 sm:px-8 md:pb-28 lg:px-12">
        <Suspense fallback={<AvailabilityWorkspaceSkeleton />}>
          <AvailabilityWorkspaceLoader />
        </Suspense>
      </section>
    </main>
  );
}

async function AvailabilityWorkspaceLoader() {
  // Keep this subtree request-time so `new Date()` is allowed while prerendering.
  await io();

  const now = new Date();
  const availabilityMap = await getAllSuitesAvailability(now.toISOString());

  return (
    <AvailabilityWorkspace
      availabilityMap={availabilityMap}
      todayIso={toPropertyIsoDate(now)}
    />
  );
}
