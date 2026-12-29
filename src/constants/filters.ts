// The filter chips in the search panel: one line per chip.
import type { MapFilters, SchoolFilter } from "../types/filters";

/**
 * A chip shows every school that teaches any of its years (see
 * utils/schoolFilters.ts): a Years 1–13 school shows with all three.
 */
export const SCHOOL_FILTERS: SchoolFilter[] = [
  {
    id: "primary",
    label: "Primary",
    hint: "Schools that teach Years 1–6",
    years: [1, 6],
  },
  {
    id: "intermediate",
    label: "Intermediate",
    hint: "Schools that teach Years 7–8: intermediates, full primaries (Years 1–8) and some high schools",
    years: [7, 8],
  },
  {
    // "High school & college" is too wide for one row of four chips: the hint says it
    id: "high",
    label: "High",
    hint: "Schools that teach Years 9–13: high schools and colleges (in NZ, many high schools are called “College”)",
    years: [9, 13],
  },
];

/** Chosen when the app opens: every school, and the suburbs */
export const DEFAULT_FILTERS: MapFilters = {
  schools: ["primary", "intermediate", "high"],
  suburbs: true,
};
