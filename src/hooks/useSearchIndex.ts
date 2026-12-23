import { useEffect, useState } from "react";
import { fetchSearchIndex } from "../api/search";
import type { SearchIndex } from "../types/search";

/**
 * The result of loading the search index. A "discriminated union": check
 * `status` first, and TypeScript then knows which other fields exist.
 * (`index` only exists when status is "ready", so you can't use it by mistake
 * while it is still loading.)
 */
export type SearchIndexState =
  | { status: "loading" }
  | { status: "ready"; index: SearchIndex }
  | { status: "error"; error: Error };

/**
 * Load /api/search-index once, when the component first appears.
 *
 * Usage:
 *   const search = useSearchIndex();
 *   if (search.status === "ready") { ...search.index.groups... }
 */
export function useSearchIndex(): SearchIndexState {
  // Start as "loading": the effect below starts the request straight away.
  const [state, setState] = useState<SearchIndexState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    fetchSearchIndex(controller.signal)
      .then((index) => setState({ status: "ready", index }))
      .catch((error: unknown) => {
        // Aborting is not a real error: it happens in the cleanup below.
        if (controller.signal.aborted) return;
        setState({
          status: "error",
          error: error instanceof Error ? error : new Error(String(error)),
        });
      });

    // Cleanup: runs when the component unmounts. In development, React's
    // StrictMode mounts, unmounts and mounts again, so without this you would
    // send two requests and set state from the first, cancelled one.
    return () => controller.abort();
  }, []); // [] = run once, after the first render

  return state;
}
