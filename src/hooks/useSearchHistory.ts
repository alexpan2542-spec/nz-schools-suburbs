import { useCallback, useEffect, useState } from "react";
import {
  addToHistory,
  clearHistory,
  fetchHistory,
  removeFromHistory,
  type HistoryEntry,
} from "../api/history";
import type { SearchGroupType } from "../types/search";

const MAX_HISTORY = 8; // the same as the backend (app/history/schemas.py)

export type SearchHistory = {
  /** Newest first; empty when signed out */
  entries: HistoryEntry[];
  add: (type: SearchGroupType, id: number, name: string) => void;
  remove: (type: SearchGroupType, id: number) => void;
  clear: () => void;
};

const same = (type: SearchGroupType, id: number) => (e: HistoryEntry) =>
  e.type === type && e.id === id;

/**
 * The signed-in user's recent searches. `userId` = who is signed in (null =
 * nobody): when it changes (sign in, sign out, another account), the list is
 * loaded again or emptied.
 *
 * Changes show at once ("optimistic"): the list is updated here first, then the
 * request is sent. If a request fails, the list is loaded again from the server,
 * so it never stays wrong.
 */
export function useSearchHistory(userId: number | null): SearchHistory {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  // Who the entries belong to: a list loaded for one user is never shown to another
  const [owner, setOwner] = useState<number | null>(null);

  const reload = useCallback((signal?: AbortSignal) => {
    fetchHistory(signal)
      .then(setEntries)
      .catch((error: unknown) => {
        if (signal?.aborted) return;
        console.error(error); // no history is fine: the search still works
      });
  }, []);

  useEffect(() => {
    if (userId === null) return;
    const controller = new AbortController();
    reload(controller.signal);
    return () => controller.abort();
  }, [userId, reload]);

  // A different user (or nobody): drop the old list straight away, while the
  // new one loads. Done during render, not in an effect (React's advice for
  // "reset state when a prop changes"), so the old list is never drawn.
  if (owner !== userId) {
    setOwner(userId);
    setEntries([]);
  }

  const add = useCallback(
    (type: SearchGroupType, id: number, name: string) => {
      if (userId === null) return;
      setEntries((list) =>
        [
          { type, id, name, searched_at: new Date().toISOString() },
          ...list.filter((e) => !same(type, id)(e)),
        ].slice(0, MAX_HISTORY),
      );
      addToHistory(type, id).catch((error: unknown) => {
        console.error(error);
        reload();
      });
    },
    [userId, reload],
  );

  const remove = useCallback(
    (type: SearchGroupType, id: number) => {
      setEntries((list) => list.filter((e) => !same(type, id)(e)));
      removeFromHistory(type, id).catch((error: unknown) => {
        console.error(error);
        reload();
      });
    },
    [reload],
  );

  const clear = useCallback(() => {
    setEntries([]);
    clearHistory().catch((error: unknown) => {
      console.error(error);
      reload();
    });
  }, [reload]);

  return { entries: userId === null ? [] : entries, add, remove, clear };
}
