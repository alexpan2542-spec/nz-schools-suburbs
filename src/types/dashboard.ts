/** One ethnic group's share of the school roll (total response). */
export type EthnicityShare = {
  group: string; // "european", "maori", ...
  label: string; // "European", "Māori", ...
  students: number;
  percent: number; // of the roll; groups can add up to more than 100
};

export type Eqi = {
  value: number; // 344–569; higher = more barriers
  schools_with_fewer_barriers_percent: number; // 0–100, the bar position
  schools_with_more_barriers_percent: number; // 0–100, "better than N%"
  note: string;
};

export type Donations = "may_request" | "camp_only" | "not_applicable";

export type Community = {
  roll: number | null;
  roll_date: string | null;
  international_students: number | null;
  ethnicity: EthnicityShare[];
  ethnicity_note: string;
  eqi: Eqi | null;
  asian_percent: number | null; // % of the roll; null when ethnicity isn't published
  donations: Donations | null;
};

export type RollYear = { year: number; roll: number };

export type RollChange = {
  from_year: number;
  to_year: number;
  from_roll: number;
  to_roll: number;
  percent: number; // negative = the roll went down
  compared_with: string; // e.g. "Contributing schools"
  similar_schools_with_less_growth_percent: number | null; // null = too small to rank
  similar_school_count: number | null;
};

export type Rolls = {
  history: RollYear[]; // oldest first
  change_5y: RollChange | null;
  note: string;
};

export type SuburbRent = { name: string; rent: number | null };

export type RentPremium = {
  enough_data: boolean;
  inside_rent: number | null;
  outside_rent: number | null;
  percent: number | null; // 12 = 12% higher inside the zone; can be negative
  inside_suburbs: SuburbRent[];
  outside_suburb_count: number;
  compared_with: string; // "primary schools with a zone"
  similar_schools_with_lower_premium_percent: number | null;
  similar_school_count: number | null;
  rent_from: string; // first quarter, "2025-10-01"
  rent_to: string;
  note: string;
};

export type DemandPart = {
  key: "roll_growth" | "rent_premium";
  label: string;
  score: number | null; // 0–100 ranking among similar schools; null = not enough data
  compared_with: string | null;
};

export type Demand = {
  index: number | null; // average of the parts with a score
  parts: DemandPart[];
  has_zone: boolean; // shown beside the index, never part of it
  zone_note: string;
  note: string;
};

export type NceaYear = {
  year: number;
  group_percent: number | null; // students at schools in this school's equity group
  all_percent: number; // students at all schools with an equity group
};

export type NceaMeasure = {
  key: "ncea_l2" | "ncea_l3" | "ue";
  label: string;
  history: NceaYear[]; // oldest first
};

export type Ncea = {
  eqi_group: "fewer" | "moderate" | "more" | null;
  group_label: string | null; // "schools with fewer barriers"
  latest_year: number;
  measures: NceaMeasure[];
  note: string;
  group_warning: string;
  nzqa_url: string;
};

export type Judgement =
  "excelling" | "doing_well" | "working_towards" | "improvement_required";

export type EroArea = {
  area: string;
  label: string; // as printed in the report
  group: "conditions" | "outcomes";
  judgement: Judgement;
  reason: string | null;
};

export type EroReport = {
  title: string;
  report_date: string | null;
  url: string; // the PDF
  health_safety: string | null;
  parsed: boolean;
  counts: Record<Judgement, number> | null;
  areas: EroArea[];
};

export type OlderReport = { title: string; month: string | null; url: string };

export type Ero = {
  latest_report: EroReport | null; // null = no new-format report yet
  older_reports: OlderReport[];
  school_page_url: string;
  note: string;
};

/** Facts about the families living in the school's area (2023 Census). */
export type ZonePopulation = {
  /** zone: its enrolment zone; nearby: no zone, so its suburb and the suburbs touching it */
  area_kind: "zone" | "nearby";
  area_names: string[]; // the suburbs, for "nearby"
  children: number; // of the school's ages, rounded to 10
  age_from: number;
  age_to: number;
  census_year: number;
  roll: number | null;
  roll_per_child: number | null;
  residents: number | null; // everyone living in the area, all ages; rounded to 10
  roll_per_resident_percent: number | null; // roll ÷ residents × 100, 1 decimal
  median_household_income: number | null; // $ a year
  household_income_over_200k: boolean; // the median is in the top band
  household_income_higher_than_percent: number | null; // share of schools with a lower median
  median_income: number | null; // adults' personal income, $ a year
  income_over_100k: boolean; // the median is in the top band
  degree_percent: number | null; // adults with a bachelor's degree or higher
  no_qualification_percent: number | null;
  note: string;
  income_note: string;
};

export type Source = {
  name: string;
  publisher: string;
  licence: string | null;
  url: string | null;
  version: string | null;
};

/** GET /api/schools/{id}/dashboard. A section is null when there is no data yet. */
export type SchoolDashboard = {
  school_id: number;
  community: Community;
  rolls: Rolls | null;
  rent_premium: RentPremium | null; // null = no school zone
  zone_population: ZonePopulation | null; // null = no year levels (e.g. specialist school)
  demand: Demand;
  ncea: Ncea | null; // null = the school doesn't teach NCEA
  ero: Ero | null; // null = we have no ERO page for this school yet
  sources: Source[];
};
