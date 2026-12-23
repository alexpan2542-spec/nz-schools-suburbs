import type { SearchGroupType } from "../types/search";

/** Rows in the "Places" group: cities/districts first, then suburbs fill the rest. */
export const PLACES_LIMIT = 3;

/**
 * The most matches to keep per index group, before the dropdown groups are made.
 * Cities and suburbs each keep PLACES_LIMIT, so either one can fill all of
 * "Places" (e.g. 5 suburbs when no city matches).
 */
export const GROUP_LIMITS: Record<SearchGroupType, number> = {
  city: PLACES_LIMIT,
  suburb: PLACES_LIMIT,
  school: 5,
};
