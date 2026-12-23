import type { AreaCollection } from "../types/areas";

/**
 * Load the areas (suburbs) inside the visible map area, with their rent
 * (GET /api/areas?bbox=…).
 *
 * @param bbox "minLng,minLat,maxLng,maxLat"
 */
export async function fetchAreasInBbox(
  bbox: string,
  signal?: AbortSignal,
): Promise<AreaCollection> {
  const response = await fetch(`/api/areas?bbox=${bbox}`, { signal });

  if (!response.ok) {
    throw new Error(
      `Areas request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as AreaCollection;
}
