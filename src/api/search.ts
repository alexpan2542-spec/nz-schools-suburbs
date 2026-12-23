import type { SearchIndex } from "../types/search";

/**
 * Load everything the search box can find (GET /api/search-index).
 *
 * The URL is relative: in development the Vite proxy sends it to the backend
 * (see vite.config.ts).
 *
 * @param signal Optional AbortSignal, so a component can cancel the request
 *               when it unmounts (useEffect cleanup).
 * @throws Error when the server answers with an error status (4xx/5xx).
 *         fetch() itself only throws on network errors, not on 404 or 500.
 */
export async function fetchSearchIndex(
  signal?: AbortSignal,
): Promise<SearchIndex> {
  const response = await fetch("/api/search-index", { signal });

  if (!response.ok) {
    throw new Error(
      `Search index request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as SearchIndex;
}
