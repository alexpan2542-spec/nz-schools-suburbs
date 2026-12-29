// Types for GET /api/search-index. They mirror the backend models in
// backend/app/routers/search.py: keep the two in step.

/** The kinds of group the search can return. More will come later (e.g. "suburb"). */
export type SearchGroupType = "city" | "suburb" | "school";

/**
 * A small label in the dropdown. The API says what it means (kind + value);
 * the CSS decides how it looks (SearchDropdown.css styles by data-kind / data-value).
 */
export type SearchTag = {
  /** What the label is about: "years", "authority", "zone" */
  kind: string;
  /** A stable code to style by: "public", "private", "zoned", "1-8", … */
  value: string;
  /** The text to show: "Public", "Years 1–8" */
  label: string;
};

/** One thing the user can find, e.g. a school. */
export type SearchItem = {
  /** Use with the group's detail endpoint, e.g. /api/schools/{id} */
  id: number;
  /** What the user searches and sees: "Hillcrest High School" */
  name: string;
  /** Second line in the dropdown: "Hillcrest, Hamilton" */
  subtitle: string;
  lat: number;
  lng: number;
  /** Short facts shown as small labels, e.g. Years 9–13 · Public · Zoned */
  tags: SearchTag[];
  /** Areas only (suburbs): [minLng, minLat, maxLng, maxLat], to fit the area on screen */
  bbox?: [number, number, number, number];
};

/** A heading in the dropdown ("Schools") and its items. */
export type SearchGroup = {
  type: SearchGroupType;
  label: string;
  items: SearchItem[];
};

/** An item the user picked, with its group type (so we know which panel to open). */
export type SearchResult = SearchItem & { type: SearchGroupType };

/**
 * A heading in the dropdown and its rows. Unlike SearchGroup, one dropdown
 * group can mix types ("Places" = cities + suburbs), so every row carries its
 * own type.
 */
export type DropdownGroup = {
  /** Stable key for React and the heading's id: "places", "schools" */
  key: string;
  label: string;
  items: SearchResult[];
  /** The signed-in user's recent searches: rows can be removed, the group cleared */
  recent?: boolean;
};

/** The whole answer of /api/search-index. */
export type SearchIndex = {
  groups: SearchGroup[];
};
