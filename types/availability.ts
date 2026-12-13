import { z } from "zod";
import {
  GUESTS_PER_SUITE,
  SUITE_COUNT,
  TOTAL_GUEST_CAPACITY,
  VILLA_SUITES,
} from "@/data/data";

/**
 * Suite IDs derive from VILLA_SUITES so the schema always matches data/data.ts.
 * The tuple cast keeps z.enum's non-empty-tuple contract without duplicating IDs.
 */
export const SUITE_IDS = VILLA_SUITES.map((suite) => suite.id) as [
  (typeof VILLA_SUITES)[number]["id"],
  ...(typeof VILLA_SUITES)[number]["id"][],
];
export const SuiteIdSchema = z.enum(SUITE_IDS);
export type SuiteId = z.infer<typeof SuiteIdSchema>;

/**
 * Timezone-agnostic ISO calendar date string ("YYYY-MM-DD")
 */
export const IsoDateStringSchema = z.iso.date({
  error: "Date must be in YYYY-MM-DD format",
});
export type IsoDateString = z.infer<typeof IsoDateStringSchema>;

/**
 * Supported OTA calendar feed sources
 */
export const OtaSourceSchema = z.enum(["airbnb", "booking"]);
export type OtaSource = z.infer<typeof OtaSourceSchema>;

/**
 * Validates all 6 server-side .env iCal feed URLs at runtime
 */
const HttpUrlSchema = z.url({
  protocol: /^https?$/,
  error: "Must be a valid http(s) .ics calendar URL",
});

export const IcalEnvSchema = z.object({
  SUITE_1_AIRBNB_ICAL_URL: HttpUrlSchema,
  SUITE_1_BOOKING_ICAL_URL: HttpUrlSchema,
  SUITE_2_AIRBNB_ICAL_URL: HttpUrlSchema,
  SUITE_2_BOOKING_ICAL_URL: HttpUrlSchema,
  SUITE_3_AIRBNB_ICAL_URL: HttpUrlSchema,
  SUITE_3_BOOKING_ICAL_URL: HttpUrlSchema,
});
export type IcalEnvConfig = z.infer<typeof IcalEnvSchema>;

/**
 * Normalized half-open booking interval [startDate, endDate)
 * startDate = check-in night (blocked)
 * endDate   = check-out morning (available for next check-in)
 */
export const BookedIntervalSchema = z.object({
  startDate: IsoDateStringSchema,
  endDate: IsoDateStringSchema,
  source: OtaSourceSchema,
});
export type BookedInterval = z.infer<typeof BookedIntervalSchema>;

/**
 * Per-source sync health for a single suite
 */
export const SuiteFeedSourcesSchema = z.object({
  airbnb: z.boolean(),
  booking: z.boolean(),
});
export type SuiteFeedSources = z.infer<typeof SuiteFeedSourcesSchema>;

/**
 * Server-processed availability payload for a single suite
 */
export const SuiteAvailabilitySchema = z.object({
  suiteId: SuiteIdSchema,
  bookedDates: z.array(IsoDateStringSchema),
  syncStatus: z.enum(["ok", "partial", "error"]),
  sources: SuiteFeedSourcesSchema,
  lastSyncedAt: z.string(),
});
export type SuiteAvailability = z.infer<typeof SuiteAvailabilitySchema>;
export type SuiteSyncStatus = SuiteAvailability["syncStatus"];

export type PropertyAvailabilityMap = Record<SuiteId, SuiteAvailability>;

/**
 * iCal feed URLs for one suite
 */
export type SuiteFeedConfig = {
  airbnbUrl: string;
  bookingUrl: string;
};

/**
 * Guest search query validation:
 * - Max 2 guests per suite => max 6 guests across 3 suites
 */
export const AvailabilitySearchSchema = z
  .object({
    checkIn: IsoDateStringSchema,
    checkOut: IsoDateStringSchema,
    guests: z
      .number()
      .int()
      .min(1, { error: "Select at least 1 guest" })
      .max(TOTAL_GUEST_CAPACITY, {
        error: `Maximum ${TOTAL_GUEST_CAPACITY} guests across all ${SUITE_COUNT} suites`,
      }),
  })
  .refine((data) => data.checkOut > data.checkIn, {
    error: "Check-out must be at least 1 night after check-in",
    path: ["checkOut"],
  });

export type AvailabilitySearchInput = z.infer<typeof AvailabilitySearchSchema>;

/**
 * Safe parser for URL search parameters (?checkIn=...&checkOut=...&guests=4)
 */
export const AvailabilityUrlParamsSchema = z
  .object({
    checkIn: IsoDateStringSchema,
    checkOut: IsoDateStringSchema,
    guests: z.coerce
      .number()
      .int()
      .min(1)
      .max(TOTAL_GUEST_CAPACITY)
      .default(GUESTS_PER_SUITE),
  })
  .refine((data) => data.checkOut > data.checkIn, {
    error: "Check-out must be after check-in",
    path: ["checkOut"],
  });

export type AvailabilityUrlParams = z.infer<typeof AvailabilityUrlParamsSchema>;

/**
 * Per-suite evaluation for a searched date range
 */
export type SuiteSearchEvaluation = {
  suiteId: SuiteId;
  isAvailable: boolean;
  conflictingDates: IsoDateString[];
  openNightsCount: number;
  totalNightsCount: number;
};

/**
 * A valid combination of suites that satisfies a group's capacity
 */
export type RoomCombination = {
  id: string;
  suiteIds: SuiteId[];
  label: string;
  maxGuests: number;
  kitchenCount: number;
  kitchenSummary: string;
  isFullVillaBuyout: boolean;
};

/**
 * Complete evaluation result rendered in the bottom summary panel
 */
export type AvailabilityMatchStatus =
  | "full_match"
  | "partial_capacity"
  | "unavailable";

export type AvailabilitySearchResult = {
  query: AvailabilitySearchInput;
  nightsCount: number;
  roomsRequired: number;
  status: AvailabilityMatchStatus;
  headline: string;
  message: string;
  suiteEvaluations: Record<SuiteId, SuiteSearchEvaluation>;
  availableSuiteIds: SuiteId[];
  combinations: RoomCombination[];
};

/* ------------------------------------------------------------------ */
/* Component props                                                     */
/* ------------------------------------------------------------------ */

export type AvailabilityWorkspaceProps = {
  availabilityMap: PropertyAvailabilityMap;
  todayIso: IsoDateString;
};

export type AvailabilitySearchBarProps = {
  initialQuery: AvailabilitySearchInput | null;
  today: Date;
  onSearch: (query: AvailabilitySearchInput) => void;
  onClear: () => void;
};

export type AvailabilityDateFieldProps = {
  id: string;
  label: string;
  placeholder: string;
  value: IsoDateString | "";
  open: boolean;
  today: Date;
  minDate: Date;
  defaultMonth: Date;
  onOpenChange: (open: boolean) => void;
  onSelect: (date: Date) => void;
};

export type AvailabilityGuestCounterProps = {
  guests: number;
  suitesNeeded: number;
  onDecrease: () => void;
  onIncrease: () => void;
};

export type SuiteAvailabilityTabsProps = {
  availabilityMap: PropertyAvailabilityMap;
  activeSuiteId: SuiteId;
  today: Date;
  searchResult: AvailabilitySearchResult | null;
  onActiveSuiteChange: (suiteId: SuiteId) => void;
};

export type SuiteCalendarPanelProps = {
  suiteName: string;
  bookedDates: IsoDateString[];
  syncStatus: SuiteSyncStatus;
  sources: SuiteFeedSources;
  lastSyncedAt: string;
  today: Date;
  defaultMonth: Date;
  searchResult: AvailabilitySearchResult | null;
};

export type SuiteSyncBadgeProps = {
  syncStatus: SuiteSyncStatus;
  sources: SuiteFeedSources;
  lastSyncedAt: string;
};

export type CalendarLegendProps = {
  showSearchLegend: boolean;
};

export type AvailabilitySummaryPanelProps = {
  searchResult: AvailabilitySearchResult | null;
  onInspectSuite: (suiteId: SuiteId) => void;
};

export type AvailabilitySummaryHeaderProps = {
  searchResult: AvailabilitySearchResult;
};

export type AvailabilityStatusBannerProps = {
  searchResult: AvailabilitySearchResult;
};

export type AvailabilityCombinationListProps = {
  searchResult: AvailabilitySearchResult;
  selectedCombinationId: string | null;
  onSelectCombination: (combinationId: string) => void;
  onInspectSuite: (suiteId: SuiteId) => void;
};

export type AvailabilityCombinationCardProps = {
  combination: RoomCombination;
  isSelected: boolean;
  onSelect: () => void;
  onInspectSuite: (suiteId: SuiteId) => void;
};

export type AvailabilityUnavailableJumpsProps = {
  searchResult: AvailabilitySearchResult;
  onInspectSuite: (suiteId: SuiteId) => void;
};

