import type { SchoolCollection, SchoolDetail } from "../types/schools";
import type { ZoneCollection } from "../types/zones";

/**
 * Load one school's details, including its zone status (GET /api/schools/{id}).
 *
 * @throws Error when the server answers with an error status (e.g. 404).
 */
export async function fetchSchool(
  schoolId: number,
  signal?: AbortSignal,
): Promise<SchoolDetail> {
  const response = await fetch(`/api/schools/${schoolId}`, { signal });

  if (!response.ok) {
    throw new Error(
      `School request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as SchoolDetail;
}

/**
 * Load a school's enrolment zone polygons (GET /api/schools/{id}/zones).
 * The answer has no features when the school has no zone.
 *
 * @throws Error when the server answers with an error status (e.g. 404).
 */
export async function fetchSchoolZones(
  schoolId: number,
  signal?: AbortSignal,
): Promise<ZoneCollection> {
  const response = await fetch(`/api/schools/${schoolId}/zones`, { signal });

  if (!response.ok) {
    throw new Error(
      `Zones request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as ZoneCollection;
}

/**
 * Load the open schools inside the visible map area (GET /api/schools?bbox=…).
 *
 * @param bbox "minLng,minLat,maxLng,maxLat"
 */
export async function fetchSchoolsInBbox(
  bbox: string,
  signal?: AbortSignal,
): Promise<SchoolCollection> {
  const response = await fetch(`/api/schools?bbox=${bbox}`, { signal });

  if (!response.ok) {
    throw new Error(
      `Schools request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as SchoolCollection;
}
