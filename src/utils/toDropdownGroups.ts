import { PLACES_LIMIT } from "../constants/search";
import type {
  DropdownGroup,
  SearchGroup,
  SearchGroupType,
  SearchResult,
} from "../types/search";

/** The items of one group type, each tagged with that type ([] if no group). */
function itemsOf(groups: SearchGroup[], type: SearchGroupType): SearchResult[] {
  const group = groups.find((g) => g.type === type);
  return group ? group.items.map((item) => ({ ...item, type })) : [];
}

/**
 * Turn the filtered index groups into the two dropdown groups:
 *
 *   Places:  big to small. Cities/districts first, then suburbs fill the
 *            empty rows, at most PLACES_LIMIT in total.
 *              "hamilton" -> Hamilton City, then 4 suburbs (Hamilton Central, …)
 *              (1 city matches, so suburbs fill the other 4 rows)
 *   Schools: as filtered.
 *
 * Empty groups are left out.
 */
export function toDropdownGroups(groups: SearchGroup[]): DropdownGroup[] {
  const places = [
    ...itemsOf(groups, "city"),
    ...itemsOf(groups, "suburb"),
  ].slice(0, PLACES_LIMIT);
  const schools = itemsOf(groups, "school");

  const result: DropdownGroup[] = [
    { key: "places", label: "Places", items: places },
    { key: "schools", label: "Schools", items: schools },
  ];
  return result.filter((group) => group.items.length > 0);
}
