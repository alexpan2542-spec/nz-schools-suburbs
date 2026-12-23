import type { SuburbRent } from "../types/rent";

/**
 * Load a suburb's rent table (GET /api/areas/{id}).
 *
 * @param suburbId The suburb's id (the same id as on the map and in the search)
 */
export async function fetchSuburbRent(
  suburbId: number,
  signal?: AbortSignal,
): Promise<SuburbRent> {
  const response = await fetch(`/api/areas/${suburbId}`, { signal });

  if (!response.ok) {
    throw new Error(
      `Rent request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as SuburbRent;
}
