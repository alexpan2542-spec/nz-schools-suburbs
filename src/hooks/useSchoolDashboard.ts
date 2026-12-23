import { useEffect, useState } from "react";
import { fetchSchoolDashboard } from "../api/dashboard";
import type { SchoolDashboard } from "../types/dashboard";

export type DashboardState =
  | { status: "loading" }
  | { status: "ready"; dashboard: SchoolDashboard }
  | { status: "error"; error: Error };

type Loaded =
  | { schoolId: number; dashboard: SchoolDashboard }
  | { schoolId: number; error: Error };

/** Load one school's dashboard. Same pattern as useSchool. */
export function useSchoolDashboard(schoolId: number): DashboardState {
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetchSchoolDashboard(schoolId, controller.signal)
      .then((dashboard) => setLoaded({ schoolId, dashboard }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setLoaded({
          schoolId,
          error: error instanceof Error ? error : new Error(String(error)),
        });
      });

    return () => controller.abort();
  }, [schoolId]);

  if (loaded === null || loaded.schoolId !== schoolId)
    return { status: "loading" };
  if ("error" in loaded) return { status: "error", error: loaded.error };
  return { status: "ready", dashboard: loaded.dashboard };
}
