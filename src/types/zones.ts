// Types for GET /api/schools/{id}/zones. They mirror ZoneProperties /
// ZoneCollection in backend/app/routers/schools.py.
import type {
  Feature,
  FeatureCollection,
  MultiPolygon,
  Polygon,
} from "geojson";

export type ZoneProperties = {
  id: number;
  school_id: number;
  /** MoE's zone name; often includes the year levels, e.g. "… (Years 1-6)" */
  name: string;
  approved_on: string | null; // ISO date "2023-04-24"
  /** The zone applies from this date. In the future = an upcoming zone. */
  effective_from: string | null;
};

export type ZoneFeature = Feature<Polygon | MultiPolygon, ZoneProperties>;

/** GeoJSON FeatureCollection; `features` is empty when the school has no zone. */
export type ZoneCollection = FeatureCollection<
  Polygon | MultiPolygon,
  ZoneProperties
> & {
  truncated: boolean;
};
