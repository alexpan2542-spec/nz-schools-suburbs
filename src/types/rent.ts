// Types for GET /api/areas/{id}. They mirror SuburbRent in
// backend/app/routers/areas.py. Whatever the rent source is, the API always
// answers in this shape, so the frontend never needs to know the source.

export type Bedrooms = "1" | "2" | "3" | "4" | "5+" | "all";

/** One line of the rent table, e.g. house, 3 bedrooms, $620 */
export type RentRow = {
  /** "all", "house", "apartment", "flat", "room", "boarding_house" (a new source may add more) */
  dwelling_type: string;
  bedrooms: Bedrooms;
  /** First day of the quarter this figure is from: "2026-07-01" */
  quarter: string;
  /** Typical (median) weekly rent; rows without one are left out by the API */
  median: number;
  lower_quartile: number | null;
  upper_quartile: number | null;
  bond_count: number | null;
  /** true = based on few bonds: show "use with care" */
  small_sample: boolean;
};

export type RentSource = {
  name: string;
  publisher: string;
  url: string | null;
  /** What the figures mean, to show under the table */
  note: string;
};

/** One ethnic group in a suburb (total responses: groups add up to more than 100%) */
export type SuburbEthnicity = {
  group: string; // "european", "maori", ...
  label: string;
  people: number;
  percent: number; // of people who stated an ethnicity
};

/** Who lives in the suburb (2023 Census). null fields: hidden or too few people */
export type SuburbProfile = {
  census_year: number;
  residents: number | null; // rounded to 10
  age_groups: { label: string; people: number; percent: number }[]; // youngest first
  median_household_income: number | null; // $ a year
  household_income_over_200k: boolean;
  household_income_higher_than_percent: number | null; // share of suburbs with a lower median
  degree_percent: number | null; // adults with a bachelor's degree or higher
  ethnicity: SuburbEthnicity[];
  owned_percent: number | null; // households in a home they own
  born_overseas_percent: number | null;
  recent_arrivals_percent: number | null; // born overseas, in NZ less than 5 years
  crowded_percent: number | null; // households needing more bedrooms
};

export type SuburbRent = {
  suburb: {
    id: number;
    name: string;
    town_city: string | null;
    sa2_code: string | null;
  };
  source: RentSource;
  profile: SuburbProfile | null; // null = no census areas in this suburb
  /** In display order (by dwelling type, then bedrooms). [] = no figures */
  rows: RentRow[];
};
