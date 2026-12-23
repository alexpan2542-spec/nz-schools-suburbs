import type {
  SearchGroup,
  SearchGroupType,
  SearchIndex,
  SearchItem,
} from "../types/search";

/**
 * Lower case and no macrons: foldText("Te Kōpuku") -> "te kopuku".
 *
 * How the macron part works: normalize("NFD") splits "ō" into "o" + a separate
 * "combining macron" character (U+0304). The regex then removes every
 * combining mark (U+0300–U+036F), so only the plain letter is left.
 */
export function foldText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/** foldText + no spaces at the ends: normalize("  Te Kōpuku ") -> "te kopuku" */
function normalize(text: string): string {
  return foldText(text).trim();
}

/**
 * How well a name matches the query. Lower is better; null = no match.
 *   0: the name starts with the query     "hill" -> "Hillcrest High School"
 *   1: a word in the name starts with it  "high" -> "Hillcrest High School"
 *   2: the name contains it somewhere     "crest" -> "Hillcrest High School"
 */
function matchScore(name: string, query: string): number | null {
  if (name.startsWith(query)) return 0;
  if (name.includes(" " + query)) return 1;
  if (name.includes(query)) return 2;
  return null;
}

/**
 * Filter the search index by what the user typed.
 *
 * Returns the same shape as the index (groups of items), but only with matching
 * items: best matches first, at most `limits[group.type]` per group (5 if not
 * given), empty groups removed.
 * The returned items are the original objects (real names, with macrons).
 * The input is never changed.
 */
export function filterSearchIndex(
  index: SearchIndex,
  query: string,
  limits: Partial<Record<SearchGroupType, number>> = {},
): SearchGroup[] {
  const q = normalize(query);
  if (q === "") return [];

  return index.groups
    .map((group) => {
      const items: SearchItem[] = group.items
        // 1. Score every item (map creates a new array, so group.items is not changed)
        .map((item) => ({ item, score: matchScore(normalize(item.name), q) }))
        // 2. Keep only the matches
        .filter(
          (m): m is { item: SearchItem; score: number } => m.score !== null,
        )
        // 3. Best score first; same score -> A to Z (stable, predictable order)
        .sort(
          (a, b) => a.score - b.score || a.item.name.localeCompare(b.item.name),
        )
        // 4. Only the top few
        .slice(0, limits[group.type] ?? 5)
        // 5. Back to plain items
        .map((m) => m.item);

      // Same type and label, fewer items
      return { ...group, items };
    })
    .filter((group) => group.items.length > 0);
}
