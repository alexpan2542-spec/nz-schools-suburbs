// Types for GET /api/areas?bbox=…. They mirror the models in
// backend/app/routers/areas.py. An "area" is a suburb from newhere.areas
// (for now Stats NZ SA2 areas); its rent comes from the SA2 it overlaps most.
import type { FeatureCollection, MultiPolygon, Polygon } from "geojson";

export type RentFigures = {
  quarter: string; // ISO date of the quarter's first day
  bond_count: number | null;
  /** null = too few bonds for a reliable median */
  median: number | null;
  lower_quartile: number | null;
  upper_quartile: number | null;
  /** true = based on few bonds: show "use with care" */
  small_sample: boolean;
};

export type AreaProperties = {
  /** Same id as the suburb items in the search index */
  id: number;
  /** "Hillcrest West" (no "(Hamilton City)" suffix any more) */
  name: string;
  /** The council that holds most of it: "Hamilton City" */
  town_city: string | null;
  /** The SA2 area the rent figures come from */
  sa2_code: string | null;
  /** A point inside the area: where the map puts its rent dot */
  lat: number;
  lng: number;
  /** The bedrooms headline_rent is for ("3" by default) */
  bedrooms: "1" | "2" | "3" | "4" | "5+" | "all";
  /**
   * The one rent shown on the map: all dwelling types, newest quarter with a
   * median in the last 12 months (see its `quarter`). null = no figure.
   */
  headline_rent: RentFigures | null;
};

export type AreaCollection = FeatureCollection<
  Polygon | MultiPolygon,
  AreaProperties
> & {
  truncated: boolean;
  quarter: string | null;
};
