import L from "leaflet";
import { HOUSE_ICON_PATH, SCHOOL_ICON_PATH } from "../constants/icons";
import { escapeHtml } from "./escapeHtml";

export type MarkerKind = "school" | "suburb";

type MarkerIconOptions = {
  kind: MarkerKind;
  /** Text under the icon ("Y9–13", "$620"); null = icon only */
  label: string | null;
  /** The clicked one: bigger and filled */
  focused: boolean;
  /** Zoomed out: a smaller icon (the caller decides whether it keeps its text) */
  compact: boolean;
};

const ICON_PATHS: Record<MarkerKind, string> = {
  school: SCHOOL_ICON_PATH,
  suburb: HOUSE_ICON_PATH,
};

/** Diameter of the round icon, in pixels */
function iconSize({ focused, compact }: MarkerIconOptions): number {
  if (focused) return 34;
  return compact ? 20 : 26;
}

// Made icons, by their options. react-leaflet replaces a marker's HTML whenever
// its `icon` prop is a *new* object, so making a fresh icon on every render
// would redraw every marker each time the map moves. Same options -> same object.
const cache = new Map<string, L.DivIcon>();

/**
 * A map marker: a round icon with a short text under it. Schools and suburbs
 * use the same design (MapMarker.css), only the picture and colour differ.
 *
 * The point on the map is the centre of the round icon.
 */
export function makeMarkerIcon(options: MarkerIconOptions): L.DivIcon {
  const { kind, label, focused, compact } = options;
  const key = `${kind}|${label ?? ""}|${focused}|${compact}`;

  const cached = cache.get(key);
  if (cached) return cached;

  const size = iconSize(options);
  const classes = [
    "map-marker",
    `map-marker--${kind}`,
    focused ? "is-focused" : "",
    compact ? "is-compact" : "",
  ].join(" ");

  const icon = L.divIcon({
    // Our own class: without one, Leaflet adds "leaflet-div-icon",
    // which draws a white square with a border behind the marker.
    className: "map-marker-root",
    html: `
      <div class="${classes}" style="width:${size}px;height:${size}px">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON_PATHS[kind]}"/></svg>
        ${label ? `<span class="map-marker__label">${escapeHtml(label)}</span>` : ""}
      </div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2], // the centre of the circle is on the point
    tooltipAnchor: [0, -size / 2], // hover text above the circle
    popupAnchor: [0, -size / 2],
  });

  cache.set(key, icon);
  return icon;
}
