import { eachDayOfInterval, format, parseISO, subDays } from "date-fns";
import { GUESTS_PER_SUITE, SUITE_COUNT } from "@/data/data";
import {
  SUITE_IDS,
  type AvailabilitySearchInput,
  type AvailabilitySearchResult,
  type IsoDateString,
  type PropertyAvailabilityMap,
  type RoomCombination,
  type SuiteId,
  type SuiteSearchEvaluation,
} from "@/types/availability";
import { SUITE_SHORT_LABELS, hasOutdoorKitchen } from "@/lib/availability-meta";

/**
 * Generates every occupied night string ("YYYY-MM-DD") in [checkIn, checkOut).
 */
export function getRequestedNights(
  checkIn: IsoDateString,
  checkOut: IsoDateString
): IsoDateString[] {
  const start = parseISO(checkIn);
  const lastNight = subDays(parseISO(checkOut), 1);

  if (lastNight < start) {
    return [];
  }

  return eachDayOfInterval({ start, end: lastNight }).map((day) =>
    format(day, "yyyy-MM-dd")
  );
}

/**
 * Generates all k-sized subsets (combinations) from an array of suite IDs.
 * Preserves natural suite order: Suite 1, Suite 2, Suite 3.
 */
function getSuiteCombinations(
  pool: SuiteId[],
  chooseCount: number
): SuiteId[][] {
  if (chooseCount <= 0 || chooseCount > pool.length) {
    return [];
  }
  if (chooseCount === pool.length) {
    return [[...pool]];
  }
  if (chooseCount === 1) {
    return pool.map((id) => [id]);
  }

  const combinations: SuiteId[][] = [];

  function backtrack(startIndex: number, current: SuiteId[]) {
    if (current.length === chooseCount) {
      combinations.push([...current]);
      return;
    }

    for (let i = startIndex; i <= pool.length - (chooseCount - current.length); i++) {
      current.push(pool[i]);
      backtrack(i + 1, current);
      current.pop();
    }
  }

  backtrack(0, []);
  return combinations;
}

/**
 * Formats a human-readable list of suite names (e.g., "Suite 1 and Suite 2").
 */
function formatSuiteList(suiteIds: SuiteId[]): string {
  const names = suiteIds.map((id) => SUITE_SHORT_LABELS[id]);
  if (names.length === 0) return "";
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

/**
 * Builds a structured RoomCombination card descriptor for a given subset of suites.
 */
function buildRoomCombination(
  suiteIds: SuiteId[],
  isFullVillaBuyout = false
): RoomCombination {
  const kitchenCount = suiteIds.filter(hasOutdoorKitchen).length;

  let kitchenSummary = "Sleep sanctuary (no outdoor mini-kitchen)";
  if (kitchenCount === 2) {
    kitchenSummary = "Includes both garden outdoor mini-kitchens";
  } else if (kitchenCount === 1) {
    kitchenSummary = "Includes 1 garden outdoor mini-kitchen";
  }

  const label = isFullVillaBuyout
    ? `All ${SUITE_COUNT} Suites (Full Villa Buyout)`
    : suiteIds.map((id) => SUITE_SHORT_LABELS[id]).join(" + ");

  return {
    id: isFullVillaBuyout ? "full-villa-buyout" : suiteIds.join("+"),
    suiteIds,
    label,
    maxGuests: suiteIds.length * GUESTS_PER_SUITE,
    kitchenCount,
    kitchenSummary,
    isFullVillaBuyout,
  };
}

/**
 * Evaluates a guest's date range and party size against all 3 suites' calendars.
 */
export function evaluatePropertyAvailability(
  availabilityMap: PropertyAvailabilityMap,
  query: AvailabilitySearchInput
): AvailabilitySearchResult {
  const requestedNights = getRequestedNights(query.checkIn, query.checkOut);
  const nightsCount = requestedNights.length;

  const roomsRequired = Math.max(1, Math.ceil(query.guests / GUESTS_PER_SUITE));

  const suiteEvaluations = {} as Record<SuiteId, SuiteSearchEvaluation>;
  const availableSuiteIds: SuiteId[] = [];

  for (const suiteId of SUITE_IDS) {
    const bookedSet = new Set(availabilityMap[suiteId].bookedDates);
    const conflictingDates = requestedNights.filter((night) =>
      bookedSet.has(night)
    );
    const isAvailable = conflictingDates.length === 0 && nightsCount > 0;

    suiteEvaluations[suiteId] = {
      suiteId,
      isAvailable,
      conflictingDates,
      openNightsCount: Math.max(0, nightsCount - conflictingDates.length),
      totalNightsCount: nightsCount,
    };

    if (isAvailable) {
      availableSuiteIds.push(suiteId);
    }
  }

  // Case 1: Zero suites free for the full date range
  if (availableSuiteIds.length === 0) {
    return {
      query,
      nightsCount,
      roomsRequired,
      status: "unavailable",
      headline: "No suites available for these exact dates",
      message: `All ${SUITE_COUNT} suites have overlapping bookings during your selected dates. Browse the suite calendars above to view nearby open nights.`,
      suiteEvaluations,
      availableSuiteIds,
      combinations: [],
    };
  }

  // Case 2: At least 1 suite is free, but fewer suites than the group's guest count requires
  if (availableSuiteIds.length < roomsRequired) {
    const maxAccommodatedGuests = availableSuiteIds.length * GUESTS_PER_SUITE;
    const availableNames = formatSuiteList(availableSuiteIds);

    const headline =
      availableSuiteIds.length === 1
        ? `Available for ${GUESTS_PER_SUITE} guests only`
        : `Available for up to ${maxAccommodatedGuests} guests only`;

    const message =
      availableSuiteIds.length === 1
        ? `Only ${availableNames} is available for your selected dates. Since each suite accommodates up to ${GUESTS_PER_SUITE} guests, this date range is available for ${GUESTS_PER_SUITE} guests only.`
        : `Only ${availableNames} are available for your selected dates, accommodating up to ${maxAccommodatedGuests} guests instead of ${query.guests} guests.`;

    return {
      query,
      nightsCount,
      roomsRequired,
      status: "partial_capacity",
      headline,
      message,
      suiteEvaluations,
      availableSuiteIds,
      combinations: [buildRoomCombination(availableSuiteIds)],
    };
  }

  // Case 3: Full capacity match — generate all valid suite combinations
  const exactCombinations = getSuiteCombinations(
    availableSuiteIds,
    roomsRequired
  ).map((ids) => buildRoomCombination(ids, ids.length === SUITE_IDS.length));

  // If all 3 suites are open and the group needs 1 or 2 suites, also offer a Full Villa Buyout option
  const combinations =
    availableSuiteIds.length === SUITE_IDS.length && roomsRequired < SUITE_IDS.length
      ? [...exactCombinations, buildRoomCombination([...SUITE_IDS], true)]
      : exactCombinations;

  const headline =
    exactCombinations.length === 1
      ? `${exactCombinations[0].label} available for ${query.guests} ${
          query.guests === 1 ? "guest" : "guests"
        }`
      : `${exactCombinations.length} suite options available for ${query.guests} guests`;

  const message =
    roomsRequired === 1
      ? `Select any available suite below to continue with your ${nightsCount}-night stay inquiry.`
      : availableSuiteIds.length === SUITE_IDS.length && roomsRequired === 2
      ? `All ${SUITE_COUNT} suites are open for your ${nightsCount}-night dates—choose which pair of suites suits your group best, or reserve the entire villa.`
      : `Choose your preferred ${roomsRequired}-suite combination below for your ${nightsCount}-night stay.`;

  return {
    query,
    nightsCount,
    roomsRequired,
    status: "full_match",
    headline,
    message,
    suiteEvaluations,
    availableSuiteIds,
    combinations,
  };
}
