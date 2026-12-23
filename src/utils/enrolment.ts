// "How to enrol": the rules for each kind of school. They come from the law
// (Education and Training Act 2020, Schedule 20) and Ministry of Education
// guidance, so they are the same for every school of a kind. School-specific
// facts (this year's out-of-zone places and ballot dates) are only published by
// each school, so the panel links to the school's website for those.
import type { SchoolDetail } from "../types/schools";

export type EnrolKind = "zoned" | "open" | "integrated" | "private" | "charter";

export function enrolKind(school: SchoolDetail): EnrolKind {
  const authority = school.authority ?? "";
  if (authority.startsWith("Private")) return "private";
  if (authority === "Charter School") return "charter";
  if (authority.startsWith("State : Integrated")) return "integrated";
  return school.zone_status === "no_zone" ? "open" : "zoned";
}

/** The one line in the panel */
export const ENROL_SUMMARY: Record<EnrolKind, string> = {
  zoned: "In zone: a place for every child · out of zone: ballot",
  open: "No zone: any child can enrol if there's room",
  integrated:
    "Places first for families linked to the school's special character",
  private: "Private: apply to the school · fees",
  charter: "Charter school: apply to the school",
};

/** Out-of-zone priority order (Schedule 20, clause 2) */
export const OUT_OF_ZONE_PRIORITY = [
  "Children accepted into a special programme the school runs (for example learning support or te reo Māori immersion)",
  "Brothers and sisters of current students",
  "Brothers and sisters of past students",
  "Children of past students",
  "Children of school staff or board members",
  "All other children",
];

export const MOE_ENROLMENT_URL =
  "https://www.education.govt.nz/parents-and-caregivers/schools-year-0-13/starting-school/school-zones-and-enrolment-schemes";

export const MOE_DOMESTIC_URL =
  "https://education.govt.nz/our-work/legislation/definition-of-domestic-student";
