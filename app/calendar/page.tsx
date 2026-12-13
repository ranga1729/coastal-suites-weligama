import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import AvailabilityWorkspace from "@/components/availability/availability-workspace";
import AvailabilityWorkspaceSkeleton from "@/components/availability/availability-workspace-skeleton";
import MainCtaSection from "@/components/main-cta-section";
import {
  OTA_PLATFORM_LABELS,
  PROPERTY_NAME,
  SUITE_COUNT,
  TOTAL_GUEST_CAPACITY,
} from "@/data/data";
import { toPropertyIsoDate } from "@/lib/availability-date";
import { getAllSuitesAvailability } from "@/lib/ical-service";

export const metadata: Metadata = {
  title: `Suite Availability | ${PROPERTY_NAME}`,
  description: `Check live availability across all ${SUITE_COUNT} private suites at ${PROPERTY_NAME}. Search dates for 1 to ${TOTAL_GUEST_CAPACITY} guests, synced with ${OTA_PLATFORM_LABELS.airbnb} and ${OTA_PLATFORM_LABELS.booking}.`,
};

export default function AvailabilityPage() {
  return (
    <main className="min-h-screen w-full bg-(--bg-canvas) text-(--text-primary)">
      {/* Editorial Header */}
      <section className="mx-auto max-w-360 px-4 pt-[calc(var(--header-h)+1.25rem)] pb-8 sm:px-8 md:pt-[calc(var(--header-h)+2rem)] md:pb-10 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-(--accent-botanical-bg) px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-(--accent-botanical)">
              LIVE AVAILABILITY · {SUITE_COUNT} PRIVATE SUITES
            </span>
            <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-(--text-primary) sm:text-5xl">
              Check open dates across our suites.
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-(--text-secondary) sm:text-base">
            Browse real-time availability synced with{" "}
            {OTA_PLATFORM_LABELS.airbnb} and {OTA_PLATFORM_LABELS.booking}, or
            enter your dates and party size to find the right suite combination.
          </p>
        </div>
      </section>

      {/* Interactive Search, Tabs & Summary Workspace */}
      <section className="mx-auto max-w-360 px-4 pb-6 sm:px-8 md:pb-8 lg:px-12">
        <Suspense fallback={<AvailabilityWorkspaceSkeleton />}>
          <AvailabilityWorkspaceLoader />
        </Suspense>
      </section>

      <MainCtaSection />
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
