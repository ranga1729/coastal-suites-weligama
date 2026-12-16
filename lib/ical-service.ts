import "server-only";

import ical, { type DateWithTimeZone } from "node-ical";
import { eachDayOfInterval, format, parseISO, subDays } from "date-fns";
import { cacheLife, cacheTag } from "next/cache";
import {
  IcalEnvSchema,
  SUITE_IDS,
  type BookedInterval,
  type IsoDateString,
  type OtaSource,
  type PropertyAvailabilityMap,
  type SuiteAvailability,
  type SuiteFeedConfig,
  type SuiteId,
} from "@/types/availability";
import { toPropertyIsoDate } from "@/lib/availability-date";

const ICAL_REVALIDATE_SECONDS = 900; // 15 minutes
const ICAL_TIMEOUT_MS = 8_000;

/**
 * Validates and maps the 6 .env calendar URLs per suite ID.
 */
function getValidatedFeedConfigs(): Record<SuiteId, SuiteFeedConfig> {
  const parsed = IcalEnvSchema.safeParse(process.env);

  if (!parsed.success) {
    const missingOrInvalid = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");

    throw new Error(
      `[ical-service] Invalid or missing iCal environment variables (${missingOrInvalid}). Check .env.`
    );
  }

  const env = parsed.data;

  return {
    "room-1": {
      airbnbUrl: env.SUITE_1_AIRBNB_ICAL_URL,
      bookingUrl: env.SUITE_1_BOOKING_ICAL_URL,
    },
    "room-2": {
      airbnbUrl: env.SUITE_2_AIRBNB_ICAL_URL,
      bookingUrl: env.SUITE_2_BOOKING_ICAL_URL,
    },
    "room-3": {
      airbnbUrl: env.SUITE_3_AIRBNB_ICAL_URL,
      bookingUrl: env.SUITE_3_BOOKING_ICAL_URL,
    },
  };
}

/**
 * Converts a node-ical DateWithTimeZone into a timezone-agnostic "YYYY-MM-DD" string.
 * - For VALUE=DATE events (dateOnly === true), node-ical builds a local-midnight Date,
 *   so local getters return the exact calendar date.
 * - For DATE-TIME events, formats in the property timezone.
 */
function toIsoDateString(value: DateWithTimeZone): IsoDateString {
  if (value.dateOnly) {
    return format(value, "yyyy-MM-dd");
  }

  return toPropertyIsoDate(value);
}

/**
 * Expands a half-open [startDate, endDate) reservation into occupied night strings.
 * Example: Dec 17 -> Dec 25 blocks Dec 17..Dec 24 and leaves Dec 25 open for check-in.
 */
function expandIntervalToNights(interval: BookedInterval): IsoDateString[] {
  const start = parseISO(interval.startDate);
  const lastOccupiedNight = subDays(parseISO(interval.endDate), 1);

  if (lastOccupiedNight < start) {
    return [];
  }

  return eachDayOfInterval({ start, end: lastOccupiedNight }).map((day) =>
    format(day, "yyyy-MM-dd")
  );
}

/**
 * Fetches and parses a single .ics feed from Airbnb or Booking.com.
 */
async function fetchAndParseFeed(
  url: string,
  source: OtaSource
): Promise<BookedInterval[]> {
  const response = await fetch(url, {
    headers: {
      Accept: "text/calendar, text/plain;q=0.9, */*;q=0.8",
      "User-Agent": "CoastalSuitesWeligama-AvailabilitySync/1.0",
    },
    signal: AbortSignal.timeout(ICAL_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch ${source} iCal feed (HTTP ${response.status})`
    );
  }

  const rawIcs = await response.text();
  const parsedCalendar = await ical.async.parseICS(rawIcs);
  const intervals: BookedInterval[] = [];

  for (const entry of Object.values(parsedCalendar)) {
    if (!entry || entry.type !== "VEVENT") {
      continue;
    }

    const event = entry;

    // Ignore cancelled reservations
    if (event.status?.toUpperCase() === "CANCELLED") {
      continue;
    }

    if (!event.start || !event.end) {
      continue;
    }

    const startDate = toIsoDateString(event.start);
    const endDate = toIsoDateString(event.end);

    if (endDate > startDate) {
      intervals.push({ startDate, endDate, source });
    }
  }

  return intervals;
}

/**
 * Caches each OTA feed for 15 minutes, tagged for on-demand revalidation.
 */
async function getCachedFeed(
  url: string,
  source: OtaSource
): Promise<BookedInterval[]> {
  "use cache";
  cacheLife({ revalidate: ICAL_REVALIDATE_SECONDS });
  cacheTag("ical-availability");

  return fetchAndParseFeed(url, source);
}

/**
 * Fetches, merges, and deduplicates Airbnb + Booking.com availability for a single suite.
 */
async function getSuiteAvailability(
  suiteId: SuiteId,
  config: SuiteFeedConfig,
  syncedAtIso: string
): Promise<SuiteAvailability> {
  const [airbnbResult, bookingResult] = await Promise.allSettled([
    getCachedFeed(config.airbnbUrl, "airbnb"),
    getCachedFeed(config.bookingUrl, "booking"),
  ]);

  const airbnbOk = airbnbResult.status === "fulfilled";
  const bookingOk = bookingResult.status === "fulfilled";

  if (!airbnbOk) {
    console.error(
      `[ical-service] Airbnb sync failed for ${suiteId}:`,
      airbnbResult.reason
    );
  }
  if (!bookingOk) {
    console.error(
      `[ical-service] Booking.com sync failed for ${suiteId}:`,
      bookingResult.reason
    );
  }

  const combinedIntervals: BookedInterval[] = [
    ...(airbnbOk ? airbnbResult.value : []),
    ...(bookingOk ? bookingResult.value : []),
  ];

  const uniqueBookedNights = new Set<IsoDateString>();
  for (const interval of combinedIntervals) {
    for (const night of expandIntervalToNights(interval)) {
      uniqueBookedNights.add(night);
    }
  }

  const syncStatus: SuiteAvailability["syncStatus"] =
    airbnbOk && bookingOk
      ? "ok"
      : airbnbOk || bookingOk
      ? "partial"
      : "error";

  return {
    suiteId,
    bookedDates: Array.from(uniqueBookedNights).sort(),
    syncStatus,
    sources: {
      airbnb: airbnbOk,
      booking: bookingOk,
    },
    lastSyncedAt: syncedAtIso,
  };
}

/**
 * Main server entry point called by app/calendar/page.tsx.
 * Concurrently syncs all 6 OTA feeds across Suite 1, Suite 2, and Suite 3.
 * The caller owns the timestamp so this can run inside a request-time scope.
 */
export async function getAllSuitesAvailability(
  syncedAtIso: string
): Promise<PropertyAvailabilityMap> {
  const feedConfigs = getValidatedFeedConfigs();

  const entries = await Promise.all(
    SUITE_IDS.map(async (suiteId) => {
      const availability = await getSuiteAvailability(
        suiteId,
        feedConfigs[suiteId],
        syncedAtIso
      );
      return [suiteId, availability] as const;
    })
  );

  console.log("test: ", entries[2])

  return Object.fromEntries(entries) as PropertyAvailabilityMap;
}
