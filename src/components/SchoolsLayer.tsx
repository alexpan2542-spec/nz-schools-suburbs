import { Marker, Tooltip } from "react-leaflet";
import { fetchSchoolsInBbox } from "../api/schools";
import { LABEL_MIN_ZOOM } from "../constants/map";
import { useBboxData } from "../hooks/useBboxData";
import { useMapBbox } from "../hooks/useMapBbox";
import { useMapZoom } from "../hooks/useMapZoom";
import type { SchoolFilterId } from "../types/filters";
import { matchesSchoolFilters } from "../utils/schoolFilters";
import { makeMarkerIcon } from "../utils/markerIcon";
import "./MapMarker.css";

// Leaflet sorts markers by how far down the screen they are. These offsets
// win over that: schools above houses, the clicked one above everything.
const Z_SCHOOL = 1000;
const Z_FOCUSED = 2000;

type SchoolsLayerProps = {
  /** The ticked school chips: show only schools that teach their years */
  ticked: SchoolFilterId[];
  /** The clicked school: its marker is bigger and filled */
  focusId: number | null;
  /** A marker was clicked: the map shows that school's zone */
  onSchoolClick: (schoolId: number) => void;
  /** The mouse is over a marker (id), or left it (null): preview its zone */
  onSchoolHover: (schoolId: number | null) => void;
};

/**
 * Open schools in the visible map area: a school icon with the year range
 * ("Y9–13") under it; icons only when zoomed out. Hover shows the name and
 * a preview of the zone; a click shows the zone and opens the details panel
 * (the other markers stay).
 * Must be inside <MapContainer>.
 */
export default function SchoolsLayer({
  ticked,
  focusId,
  onSchoolClick,
  onSchoolHover,
}: SchoolsLayerProps) {
  const bbox = useMapBbox();
  const zoom = useMapZoom();
  const { data } = useBboxData(fetchSchoolsInBbox, bbox);
  if (!data) return null;

  const compact = zoom < LABEL_MIN_ZOOM;

  return (
    <>
      {data.features
        // Filtered here, not by the API: the chips change instantly, with no new request
        .filter((feature) =>
          matchesSchoolFilters(feature.properties.years, ticked),
        )
        .map((feature) => {
          const [lng, lat] = feature.geometry.coordinates; // GeoJSON order: lng first
          const school = feature.properties;
          const focused = school.id === focusId;
          return (
            <Marker
              key={school.id}
              position={[lat, lng]}
              // Zoomed out: icon only (too many labels would overlap)
              icon={makeMarkerIcon({
                kind: "school",
                label: compact ? null : school.years,
                focused,
                compact,
              })}
              zIndexOffset={focused ? Z_FOCUSED : Z_SCHOOL}
              eventHandlers={{
                click: () => onSchoolClick(school.id),
                mouseover: () => onSchoolHover(school.id),
                mouseout: () => onSchoolHover(null),
              }}
            >
              <Tooltip direction="top">{school.name}</Tooltip>
            </Marker>
          );
        })}
    </>
  );
}
