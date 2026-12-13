import { VILLA_SUITES } from "@/data/data";
import type { SuiteId } from "@/types/availability";
import type { VillaSuite } from "@/types/types";

/**
 * Converts a suite code ("SUITE 1") into its display label ("Suite 1").
 */
function formatSuiteCode(code: string): string {
  return code
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

/**
 * Stable short labels shared by the engine, tabs, and summary cards.
 */
export const SUITE_SHORT_LABELS = Object.fromEntries(
  VILLA_SUITES.map((suite) => [suite.id, formatSuiteCode(suite.code)])
) as Record<SuiteId, string>;

export function getVillaSuite(suiteId: SuiteId): VillaSuite {
  return VILLA_SUITES.find((suite) => suite.id === suiteId) ?? VILLA_SUITES[0];
}

export function hasOutdoorKitchen(suiteId: SuiteId): boolean {
  return getVillaSuite(suiteId).hasKitchen;
}
