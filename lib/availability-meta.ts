import { VILLA_SUITES } from "@/data/data";
import type { SuiteId } from "@/types/availability";
import type { VillaSuite } from "@/types/types";

/**
 * Stable short labels shared by the engine, tabs, and summary cards.
 */
export const SUITE_SHORT_LABELS = Object.fromEntries(
  VILLA_SUITES.map((suite) => [suite.id, suite.id.replace("room-", "Suite ")])
) as Record<SuiteId, string>;

export function getVillaSuite(suiteId: SuiteId): VillaSuite {
  return VILLA_SUITES.find((suite) => suite.id === suiteId) ?? VILLA_SUITES[0];
}

export function hasOutdoorKitchen(suiteId: SuiteId): boolean {
  return getVillaSuite(suiteId).hasKitchen;
}

export function getKitchenNote(suite: VillaSuite): string {
  return suite.hasKitchen
    ? "Private outdoor mini-kitchen for light meals and coffee."
    : "No outdoor mini-kitchen in this suite (sleep sanctuary).";
}

export function getEntranceNote(suite: VillaSuite): string {
  const location =
    suite.levelPosition === "Center"
      ? "at the villa center"
      : `on the ${suite.levelPosition.toLowerCase()}`;

  return `Private garden entrance ${location}.`;
}
