/** The user's position from the browser (Geolocation API) */
export type GeoPosition = {
  lat: number;
  lng: number;
  /** How far off it may be, in metres */
  accuracy: number;
};

export type GeoStatus =
  "idle" | "locating" | "ready" | "denied" | "error" | "unavailable";

/** Why there is no position */
export type GeoFailure = "denied" | "error" | "unavailable";

/** What one locate() call gives back */
export type LocateResult =
  { ok: true; position: GeoPosition } | { ok: false; reason: GeoFailure };
