// Types for the /api/schools endpoints. They mirror the models in
// backend/app/routers/schools.py.
import type { FeatureCollection, Point } from "geojson";

export type SchoolLevel =
  "primary" | "intermediate" | "secondary" | "composite" | "other";

/**
 * - zoned:        has zone polygons (draw them)
 * - written_only: has an enrolment scheme, but MoE describes the zone in words only
 * - no_zone:      no enrolment scheme = open enrolment
 */
export type ZoneStatus = "zoned" | "written_only" | "no_zone";

export type ZoneSummary = {
  id: number;
  name: string;
  approved_on: string | null;
  effective_from: string | null;
};

export type SchoolDetail = {
  id: number;
  moe_number: number;
  name: string;
  school_type: string;
  level: SchoolLevel;
  authority: string | null;
  gender: string | null;
  eqi: number | null;
  roll: number | null;
  has_enrolment_scheme: boolean;
  street: string | null;
  suburb: string | null;
  city: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  /** Short year range for the map label: "Y1–8", "Y9–13" (null = no year levels) */
  years: string | null;
  status: "open" | "proposed" | "closed";
  territorial_authority: string | null;
  sa2_code: string | null;
  roll_date: string | null;
  opened_on: string | null;
  lat: number;
  lng: number;
  zone_status: ZoneStatus;
  zones: ZoneSummary[];
};

/** One school point from GET /api/schools?bbox=… */
export type SchoolPointProperties = Omit<
  SchoolDetail,
  | "status"
  | "territorial_authority"
  | "sa2_code"
  | "roll_date"
  | "opened_on"
  | "lat"
  | "lng"
  | "zone_status"
  | "zones"
>;

/** GET /api/schools?bbox=… : open schools in the visible map area */
export type SchoolCollection = FeatureCollection<
  Point,
  SchoolPointProperties
> & {
  truncated: boolean;
};
