import type { SearchGroupType } from "../types/search";

// The signed-in user's recent searches (GET/PUT/DELETE /api/search-history/schools).
// The backend keeps the newest 8, per user. Every call needs the session cookie,
// which the browser sends by itself (same site in development: the Vite proxy).

const BASE = "/api/search-history/schools";

/** One recent search, as the API returns it */
export type HistoryEntry = {
  type: SearchGroupType;
  id: number;
  name: string;
  searched_at: string; // ISO date and time
};

async function check(response: Response, what: string): Promise<Response> {
  if (!response.ok) {
    throw new Error(`${what} failed: ${response.status} ${response.statusText}`);
  }
  return response;
}

/** Newest first */
export async function fetchHistory(signal?: AbortSignal): Promise<HistoryEntry[]> {
  const response = await check(await fetch(BASE, { signal }), "Loading recent searches");
  return (await response.json()) as HistoryEntry[];
}

/** "I picked this": saves it, or moves it to the top */
export async function addToHistory(type: SearchGroupType, id: number): Promise<void> {
  await check(await fetch(`${BASE}/${type}/${id}`, { method: "PUT" }), "Saving the search");
}

export async function removeFromHistory(type: SearchGroupType, id: number): Promise<void> {
  await check(
    await fetch(`${BASE}/${type}/${id}`, { method: "DELETE" }),
    "Removing the search",
  );
}

export async function clearHistory(): Promise<void> {
  await check(await fetch(BASE, { method: "DELETE" }), "Clearing recent searches");
}
