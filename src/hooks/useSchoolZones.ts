import { useEffect, useState } from "react";
import { fetchSchoolZones } from "../api/schools";
import type { ZoneCollection } from "../types/zones";

export type SchoolZonesState =
  | { status: "idle" } // no school picked
  | { status: "loading" }
  | { status: "ready"; zones: ZoneCollection }
  | { status: "error"; error: Error };

/** What the last request returned, remembered together with its school id. */
type Loaded =
  | { schoolId: number; zones: ZoneCollection }
  | { schoolId: number; error: Error };

/**
 * Load the zones of one school. Pass null when no school is picked.
 * Loads again whenever schoolId changes, and cancels the old request.
 */
export function useSchoolZones(schoolId: number | null): SchoolZonesState {
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    if (schoolId === null) return;
    const controller = new AbortController();

    fetchSchoolZones(schoolId, controller.signal)
      .then((zones) => setLoaded({ schoolId, zones }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return; // cancelled on purpose, not an error
        setLoaded({
          schoolId,
          error: error instanceof Error ? error : new Error(String(error)),
        });
      });

    return () => controller.abort();
  }, [schoolId]);

  // The state is *worked out* from what was loaded, so there is no
  // "set loading" step: if the loaded answer belongs to another school
  // (or nothing is loaded yet), we are still loading the new one.
  if (schoolId === null) return { status: "idle" };
  if (loaded === null || loaded.schoolId !== schoolId)
    return { status: "loading" };
  if ("error" in loaded) return { status: "error", error: loaded.error };
  return { status: "ready", zones: loaded.zones };
}
