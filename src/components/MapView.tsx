import { useEffect, useRef, useState } from "react";
import {
  GeoJSON,
  MapContainer,
  Marker,
  Pane,
  TileLayer,
  useMap,
  ZoomControl,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L, { type StyleFunction } from "leaflet";
import { useSchoolZones } from "../hooks/useSchoolZones";
import type { SearchResult } from "../types/search";
import type { MapFilters } from "../types/filters";
import type { ZoneCollection, ZoneProperties } from "../types/zones";
import { makeMarkerIcon } from "../utils/markerIcon";
import { HAMILTON } from "../constants/map";
import MyLocation from "./MyLocation";
import RentLayer from "./RentLayer";
import SchoolsLayer from "./SchoolsLayer";
import SuburbsLayer from "./SuburbsLayer";

// Note: every <Marker> here gets its own icon (utils/markerIcon.ts). Leaflet's
// default pin is never used; if you add a <Marker> without `icon`, it will
// show a broken image with Vite (the default looks for its images in the wrong place).

type MapViewProps = {
  /** The filter chips (kinds of school, suburbs): the only thing that
      decides which markers are drawn */
  filters: MapFilters;
  /** Picked in the search: where the map goes and what is highlighted */
  selected: SearchResult | null;
  /** School dot clicked on the map: show its zone (nothing else changes) */
  focusedSchoolId: number | null;
  /** Rent dot clicked on the map: outline that suburb (nothing else changes) */
  focusedSuburbId: number | null;
  onSchoolClick: (schoolId: number) => void;
  onSuburbClick: (suburbId: number) => void;
};

export default function MapView({
  filters,
  selected,
  focusedSchoolId,
  focusedSuburbId,
  onSchoolClick,
  onSuburbClick,
}: MapViewProps) {
  // Whose zone to draw: a clicked school dot wins over a school from the search
  const searchedSchoolId = selected?.type === "school" ? selected.id : null;
  const zoneSchoolId = focusedSchoolId ?? searchedSchoolId;
  const zones = useSchoolZones(zoneSchoolId);
  const zoneCollection = zones.status === "ready" ? zones.zones : null;

  // Only a school from the *search* moves the map to its zone.
  // A clicked dot is already on screen: the map stays where it is.
  const zoneIsFromSearch =
    zoneSchoolId !== null && zoneSchoolId === searchedSchoolId;

  // Mouse over a marker: preview its zone / boundary (dashed, no fill).
  // Local state, not in App: only the map uses it, and it is gone as soon as
  // the mouse leaves the marker.
  const [hoveredSchoolId, setHoveredSchoolId] = useState<number | null>(null);
  const [hoveredSuburbId, setHoveredSuburbId] = useState<number | null>(null);
  // The clicked school's zone is already drawn: no preview on top of it
  const previewSchoolId =
    hoveredSchoolId !== zoneSchoolId ? hoveredSchoolId : null;
  const previewZones = useSchoolZones(previewSchoolId);
  const previewCollection =
    previewZones.status === "ready" ? previewZones.zones : null;

  return (
    <>
      <MapContainer
        center={HAMILTON}
        zoom={13}
        // Allow half zoom steps, so "fit this area" can get closer to a good size
        // (with whole steps only, an area slightly too big jumps to twice as far out)
        zoomSnap={0.5}
        // The left column covers the top-left corner: zoom buttons go bottom right
        zoomControl={false}
        style={{ height: "100%", width: "100%" }}
      >
        <ZoomControl position="bottomright" />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Opens at Hamilton, then moves to the user's location (or Auckland).
            Also the "my location" button, with the zoom buttons. */}
        <MyLocation hasSearched={selected !== null} />

        {/* Suburb outlines: the picked suburb, plus the hovered / clicked one */}
        <SuburbsLayer
          highlightId={selected?.type === "suburb" ? selected.id : undefined}
          focusId={focusedSuburbId}
          hoverId={hoveredSuburbId}
          onlyHighlighted
        />

        {/* Markers come only from the filter chips, whatever was picked in the
            search. Schools last, so their markers are drawn on top. */}
        {filters.suburbs && (
          <RentLayer
            focusId={focusedSuburbId}
            onSuburbClick={onSuburbClick}
            onSuburbHover={setHoveredSuburbId}
          />
        )}
        {filters.schools.length > 0 && (
          <SchoolsLayer
            ticked={filters.schools}
            focusId={zoneSchoolId}
            onSchoolClick={onSchoolClick}
            onSchoolHover={setHoveredSchoolId}
          />
        )}

        {previewCollection && previewCollection.features.length > 0 && (
          // The hovered school's zone: the same look as a selected zone.
          // Its own pane above the zones, not clickable.
          <Pane name="zone-preview" style={{ zIndex: 385 }}>
            <GeoJSON
              key={previewSchoolId}
              data={previewCollection}
              style={zoneStyle}
              interactive={false}
            />
          </Pane>
        )}

        {zoneCollection && zoneCollection.features.length > 0 && (
          // key: react-leaflet's <GeoJSON> reads `data` only once, when it is
          // created. A new key makes React create a new one for a new school.
          // Own pane below the dots (Leaflet's shapes are at z-index 400), and
          // not clickable: otherwise the zone lies on top of the dots inside
          // it and catches their clicks.
          <Pane name="zones" style={{ zIndex: 380 }}>
            <GeoJSON
              key={zoneSchoolId}
              data={zoneCollection}
              style={zoneStyle}
              interactive={false}
            />
          </Pane>
        )}

        {selected && (
          <>
            <MoveToSelected
              selected={selected}
              // A clicked school's zone must not move the map: pass zones only
              // when they belong to the school picked in the search
              loading={zoneIsFromSearch && zones.status === "loading"}
              zones={zoneIsFromSearch ? zoneCollection : null}
            />
            {selected.type === "school" && (
              // Same marker as the school icons, filled: this is the picked one
              <Marker
                position={[selected.lat, selected.lng]}
                // Clickable: after looking at a suburb, a click brings the school back
                eventHandlers={{ click: () => onSchoolClick(selected.id) }}
                icon={makeMarkerIcon({
                  kind: "school",
                  label: searchYearsLabel(selected),
                  focused: true,
                  compact: false,
                })}
              />
            )}
          </>
        )}
      </MapContainer>
      {/* The zone message is in the details panel now (SchoolDetails) */}
    </>
  );
}

/**
 * The short years label for a school from the search, from its "years" tag
 * (value "9-13" -> "Y9–13"), so it matches the map markers. null if none.
 */
function searchYearsLabel(result: SearchResult): string | null {
  const tag = result.tags.find((t) => t.kind === "years");
  if (!tag || tag.value === "other") return null;
  return `Y${tag.value.replace("-", "–")}`;
}

/**
 * School zones, hovered or selected (same look): a green dashed line like the
 * school icons, no fill, so the map and markers inside stay easy to see.
 * Upcoming zones (start on a future date): dotted and lighter.
 */
const zoneStyle: StyleFunction<ZoneProperties> = (feature) => {
  const today = new Date().toISOString().slice(0, 10); // "2026-12-20": compares as text
  const upcoming = (feature?.properties.effective_from ?? "") > today;
  return {
    color: "#188038",
    weight: 5,
    dashArray: upcoming ? "1 10" : "10 8",
    lineCap: upcoming ? "round" : "butt", // round caps turn "1 10" into dots
    opacity: upcoming ? 0.6 : 1,
    fill: false,
  };
};

type MoveToSelectedProps = {
  selected: SearchResult;
  loading: boolean;
  zones: ZoneCollection | null;
};

/**
 * Moves the map to the picked result. It draws nothing.
 * - Suburb: fly so the whole suburb fits on screen.
 * - School with zones: fly so the whole zone fits on screen.
 * - School without zones (or zones failed to load): fly to the point.
 *
 * Why a separate component: react-leaflet only gives you the map object
 * (useMap) inside <MapContainer>, so the code that moves the map must live
 * in a child component.
 */
function MoveToSelected({ selected, loading, zones }: MoveToSelectedProps) {
  const map = useMap();
  // The result the map last moved to. Clicking another school on the map changes
  // which zone is drawn (so `zones` changes), but must not move the map again.
  const movedTo = useRef<SearchResult | null>(null);

  useEffect(() => {
    if (movedTo.current === selected) return;
    // Wait for the zones, so the map moves once (not to the point, then to the zone)
    if (loading) return;
    movedTo.current = selected;

    // Leave room for the left column (search card + result panel), so it
    // doesn't cover the place. On phones: the search card at the top and the
    // result sheet at the bottom. Worked out from `selected`, so the map
    // doesn't move again when the panel is closed.
    const panelOpens = selected.type !== "city";
    const phone = window.innerWidth <= 640;
    const left = phone ? 40 : 456; // column 400 + its 16px margin + 40
    const top = phone ? 200 : 40;
    const bottom = panelOpens && phone ? window.innerHeight / 2 + 20 : 60;
    const padding = {
      paddingTopLeft: [left, top] as [number, number],
      paddingBottomRight: [60, bottom] as [number, number],
      duration: 1,
    };

    if (selected.bbox) {
      // An area (suburb): fit the whole area on screen
      const [minLng, minLat, maxLng, maxLat] = selected.bbox;
      map.flyToBounds(
        [
          [minLat, minLng],
          [maxLat, maxLng],
        ],
        padding,
      );
    } else if (zones && zones.features.length > 0) {
      // L.geoJSON(...) is only used to measure the shapes; it is never added to the map
      const bounds = L.geoJSON(zones).getBounds();
      map.flyToBounds(bounds, padding);
    } else {
      map.flyTo([selected.lat, selected.lng], 16, { duration: 1 });
    }
    // `selected` and `zones` only change when a new result is picked or loaded,
    // so the map does not jump on other re-renders.
  }, [map, selected, loading, zones]);

  return null;
}
