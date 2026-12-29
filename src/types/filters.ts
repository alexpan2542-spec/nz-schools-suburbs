// Types for the filter chips in the search panel. The lists are in
// constants/filters.ts.

/** Which kinds of school the map shows */
export type SchoolFilterId = "primary" | "intermediate" | "high";

export type SchoolFilter = {
  id: SchoolFilterId;
  label: string;
  /** Shown when the mouse is over the chip */
  hint: string;
  /** The year levels this chip stands for: [first, last] */
  years: [number, number];
};

/** Everything the chips decide. The map draws only what is chosen here. */
export type MapFilters = {
  /** Empty = no school markers */
  schools: SchoolFilterId[];
  /** Show the suburb markers (house icon + 3-bedroom rent) */
  suburbs: boolean;
};
