import { useEffect, useState } from "react";

type Fetcher<T> = (bbox: string, signal: AbortSignal) => Promise<T>;

/**
 * Load map data for a bbox, again whenever the bbox changes (old requests are
 * cancelled).
 *
 * While new data loads, the *previous* data is still returned, so the map
 * layer doesn't disappear and flicker each time the user pans.
 *
 * @param fetcher A function defined outside components (e.g. fetchAreasInBbox),
 *                so it is the same function on every render.
 * @returns data: the last loaded data (or null); key: the bbox it belongs to
 *          (useful as a React key, to redraw a layer when the data changes).
 */
export function useBboxData<T>(fetcher: Fetcher<T>, bbox: string) {
  const [loaded, setLoaded] = useState<{ bbox: string; data: T } | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetcher(bbox, controller.signal)
      .then((data) => setLoaded({ bbox, data }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return; // cancelled on purpose
        // Keep showing the previous data; a map layer failing is not worth a popup
        console.error(error);
      });

    return () => controller.abort();
  }, [fetcher, bbox]);

  return {
    data: loaded?.data ?? null,
    key: loaded?.bbox ?? "",
    loading: loaded?.bbox !== bbox,
  };
}
