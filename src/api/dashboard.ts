import type { SchoolDashboard } from "../types/dashboard";

/**
 * Load one school's dashboard (GET /api/schools/{id}/dashboard).
 *
 * @throws Error when the server answers with an error status (e.g. 404).
 */
export async function fetchSchoolDashboard(
  schoolId: number,
  signal?: AbortSignal,
): Promise<SchoolDashboard> {
  const response = await fetch(`/api/schools/${schoolId}/dashboard`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(
      `Dashboard request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as SchoolDashboard;
}
