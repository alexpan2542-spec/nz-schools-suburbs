import { useEffect, useState } from "react";
import { fetchSuburbRent } from "../api/rent";
import type { SuburbRent } from "../types/rent";

export type SuburbRentState =
  | { status: "idle" } // no suburb picked
  | { status: "loading" }
  | { status: "ready"; rent: SuburbRent }
  | { status: "error"; error: Error };

/** What the last request returned, remembered together with its suburb id. */
type Loaded =
  { suburbId: number; rent: SuburbRent } | { suburbId: number; error: Error };

/**
 * Load one suburb's rent table. Pass null when no suburb is picked.
 * Same pattern as useSchool: loads again when suburbId changes and cancels
 * the old request.
 */
export function useSuburbRent(suburbId: number | null): SuburbRentState {
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    if (suburbId === null) return;
    const controller = new AbortController();

    fetchSuburbRent(suburbId, controller.signal)
      .then((rent) => setLoaded({ suburbId, rent }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return; // cancelled on purpose, not an error
        setLoaded({
          suburbId,
          error: error instanceof Error ? error : new Error(String(error)),
        });
      });

    return () => controller.abort();
  }, [suburbId]);

  // Worked out from what was loaded: an answer for another suburb means
  // we are still loading the new one.
  if (suburbId === null) return { status: "idle" };
  if (loaded === null || loaded.suburbId !== suburbId)
    return { status: "loading" };
  if ("error" in loaded) return { status: "error", error: loaded.error };
  return { status: "ready", rent: loaded.rent };
}
