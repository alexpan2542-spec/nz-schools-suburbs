// One-line summaries for the fact rows in the school panel (layer 1).
// The details behind each line are in components/SchoolFactDetails.tsx (layer 2).
import type {
  Community,
  Donations,
  Ero,
  Rolls,
  ZonePopulation,
} from "../types/dashboard";
import type { ZoneStatus } from "../types/schools";

/** The newest ERO report to link to: the 2026-format one, else the latest older one. */
export function latestEroReport(
  ero: Ero | null,
): { title: string; url: string } | null {
  if (ero === null) return null;
  if (ero.latest_report)
    return { title: ero.latest_report.title, url: ero.latest_report.url };
  return ero.older_reports[0] ?? null;
}

/** "760 · up 5% since 2021" */
export function studentsSummary(
  community: Community,
  rolls: Rolls | null,
): string {
  if (community.roll === null) return "Not known";
  const roll = community.roll.toLocaleString("en-NZ");
  const change = rolls?.change_5y;
  if (!change) return roll;
  // The API rounds to a whole percent: 774 -> 771 is "0%", which reads oddly as "up 0%"
  if (Math.abs(change.percent) < 1)
    return `${roll} · about the same since ${change.from_year}`;
  const direction = change.percent > 0 ? "up" : "down";
  return `${roll} · ${direction} ${Math.abs(change.percent)}% since ${change.from_year}`;
}

export const ZONE_LABELS: Record<ZoneStatus, string> = {
  zoned: "Enrolment zone (on the map)",
  written_only: "Zone described in writing only",
  no_zone: "No zone: open enrolment",
};

/** "in the zone" / "in nearby suburbs": where the area facts come from. */
export function areaPhrase(zone: ZonePopulation): string {
  return zone.area_kind === "zone" ? "in the zone" : "in nearby suburbs";
}

/** "+5%", "−3%", "±0%" (a real minus sign) */
export function signedPercent(percent: number): string {
  const sign = percent > 0 ? "+" : percent < 0 ? "−" : "±";
  return `${sign}${Math.abs(percent)}%`;
}

export const DONATIONS_SHORT: Record<Donations, string> = {
  may_request: "May ask for donations",
  camp_only: "No general donations",
  not_applicable: "Not in the donations scheme",
};

export const DONATIONS_TEXT: Record<Donations, string> = {
  may_request: "The school may ask families for donations.",
  camp_only:
    "No general donations: the school gets extra government funding instead. It may still ask for camp costs.",
  not_applicable: "Not part of the donations scheme (e.g. a private school).",
};

/** "2026-11-02" -> "2 November 2026" */
export function longDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-NZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** "2025-10-01" -> "Oct 2025"; with end = true, the quarter's last month ("Dec 2025"). */
export function quarterMonth(quarter: string, end = false): string {
  const d = new Date(`${quarter}T00:00:00`);
  if (end) d.setMonth(d.getMonth() + 2);
  return d.toLocaleDateString("en-NZ", { month: "short", year: "numeric" });
}

/* ---------- the "Summary" rows: colours and info tips ---------- */

/*
 * Text colours for the Equity Index: the bar's green → amber → red, but darker so
 * the text stays readable on white (contrast 5.6–6.5 at every position).
 */
type Rgb = [number, number, number];
const GREEN: Rgb = [0x13, 0x73, 0x33];
const AMBER: Rgb = [0xa3, 0x52, 0x00];
const RED: Rgb = [0xc5, 0x22, 0x1f];

/** position: 0 = the lowest number among schools (green), 100 = the highest (red) */
export function rankColour(position: number): string {
  const p = Math.min(100, Math.max(0, position)) / 50; // 0–2
  const [from, to, t] = p <= 1 ? [GREEN, AMBER, p] : [AMBER, RED, p - 1];
  const rgb = from.map((c, k) => Math.round(c + (to[k] - c) * t));
  return `rgb(${rgb.join(", ")})`;
}

export const EQI_INFO =
  "Lower number = families are better off, and the school needs less " +
  "government support. The Equity Index (344–569) is the Ministry of " +
  "Education's estimate of the socio-economic barriers students face; " +
  "schools with a higher number get more extra funding. " +
  '"Better than 87%" means 87% of NZ schools have a higher number. ' +
  "It is about families, not the quality of teaching.";

export function ratioInfo(zone: ZonePopulation): string {
  return (
    `The school's students compared with children aged ${zone.age_from}–${zone.age_to} living ` +
    `${areaPhrase(zone)} (${zone.census_year} Census). Above 100%: more ` +
    "students than local children, so families from further away choose " +
    "this school too. It does not mean that share of local children go here: " +
    "some local children go to other schools."
  );
}

export const ASIAN_INFO =
  "Share of students who say they are Asian (students can be in more than " +
  "one ethnic group). Most new migrant families in NZ come from Asia, so a " +
  "high share often means migrant families choose this school. It is only a " +
  "rough sign: many Asian students were born in NZ.";

/** "$126,100" a year, or "$200k+" in the census top band */
export function incomeHeadline(zone: ZonePopulation): string {
  if (zone.household_income_over_200k) return "$200k+";
  return `$${(zone.median_household_income ?? 0).toLocaleString("en-NZ")}`;
}

export const INCOME_INFO =
  "Median household income of the families living around the school, " +
  "compared with the areas of all NZ schools. Higher income usually means " +
  "families can spend more on extras (donations, trips, tutoring) and the " +
  "school has less need for government support. It is about the " +
  "neighbourhood, not the quality of teaching.";

export const RENT_INFO =
  "Weekly rent for a 3-bedroom home, new tenancies in the last 12 months " +
  "(MBIE bond data). Inside = suburbs mostly inside the school zone; " +
  "outside = suburbs within 5 km that are mostly outside it. Clearly dearer " +
  "inside often means families pay extra to live in this school's zone. " +
  "Differences under 5% may be just noise.";
