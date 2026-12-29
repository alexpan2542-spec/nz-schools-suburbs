import { SCHOOL_FILTERS } from "../constants/filters";
import type { SchoolFilterId } from "../types/filters";

/** "Y1–8" -> [1, 8]; null (no year levels, e.g. a specialist school) -> null */
export function parseYears(years: string | null): [number, number] | null {
  const match = years?.match(/^Y(\d+)–(\d+)$/);
  return match ? [Number(match[1]), Number(match[2])] : null;
}

/**
 * Does a school teach any year of a ticked chip? A Years 1–8 school shows with
 * "Primary" (1–6) and with "Intermediate" (7–8): Year 7–8 children can go there
 * too. Schools without year levels match no chip.
 */
export function matchesSchoolFilters(
  years: string | null,
  ticked: SchoolFilterId[],
): boolean {
  const range = parseYears(years);
  if (!range) return false;
  const [first, last] = range;
  return SCHOOL_FILTERS.some(
    (f) => ticked.includes(f.id) && first <= f.years[1] && last >= f.years[0],
  );
}
