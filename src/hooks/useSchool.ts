import { useEffect, useState } from "react";
import { fetchSchool } from "../api/schools";
import type { SchoolDetail } from "../types/schools";

export type SchoolState =
  | { status: "idle" } // no school picked
  | { status: "loading" }
  | { status: "ready"; school: SchoolDetail }
  | { status: "error"; error: Error };

/** What the last request returned, remembered together with its school id. */
type Loaded =
  | { schoolId: number; school: SchoolDetail }
  | { schoolId: number; error: Error };

/**
 * Load one school's details. Pass null when no school is picked.
 * Same pattern as useSchoolZones: loads again when schoolId changes and
 * cancels the old request.
 */
export function useSchool(schoolId: number | null): SchoolState {
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    if (schoolId === null) return;
    const controller = new AbortController();

    fetchSchool(schoolId, controller.signal)
      .then((school) => setLoaded({ schoolId, school }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return; // cancelled on purpose, not an error
        setLoaded({
          schoolId,
          error: error instanceof Error ? error : new Error(String(error)),
        });
      });

    return () => controller.abort();
  }, [schoolId]);

  // Worked out from what was loaded: an answer for another school means
  // we are still loading the new one.
  if (schoolId === null) return { status: "idle" };
  if (loaded === null || loaded.schoolId !== schoolId)
    return { status: "loading" };
  if ("error" in loaded) return { status: "error", error: loaded.error };
  return { status: "ready", school: loaded.school };
}
