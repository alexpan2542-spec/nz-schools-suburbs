import { Marker, Tooltip } from "react-leaflet";
import { fetchAreasInBbox } from "../api/areas";
import { LABEL_MIN_ZOOM, RENT_LABEL_MIN_ZOOM } from "../constants/map";
import { useBboxData } from "../hooks/useBboxData";
import { useMapBbox } from "../hooks/useMapBbox";
import { useMapZoom } from "../hooks/useMapZoom";
import { makeMarkerIcon } from "../utils/markerIcon";
import "./MapMarker.css";

// Below the schools (SchoolsLayer uses 1000); the clicked one above everything
const Z_SUBURB = 0;
const Z_FOCUSED = 2000;

type RentLayerProps = {
  /** The clicked suburb: its marker is bigger and filled */
  focusId: number | null;
  /** A marker was clicked: outline the suburb and open its details */
  onSuburbClick: (suburbId: number) => void;
  /** The mouse is over a marker (id), or left it (null): preview its boundary */
  onSuburbHover: (suburbId: number | null) => void;
};

/**
 * Every suburb in the visible map area: a house icon with its typical
 * 3-bedroom rent ("$620") under it; icon only if there is no figure.
 * The rent shows from RENT_LABEL_MIN_ZOOM (a city on screen), with a smaller
 * icon until LABEL_MIN_ZOOM; further out, icons only. The suburb's name is not on the map: hover
 * shows it, and a click opens the details panel (rent table).
 * Must be inside <MapContainer>.
 *
 * It asks /api/areas for the same bbox as SuburbsLayer; the browser cache
 * (Cache-Control) answers the second request, so it is not loaded twice.
 */
export default function RentLayer({
  focusId,
  onSuburbClick,
  onSuburbHover,
}: RentLayerProps) {
  const bbox = useMapBbox();
  const zoom = useMapZoom();
  const { data } = useBboxData(fetchAreasInBbox, bbox);
  if (!data) return null;

  const compact = zoom < LABEL_MIN_ZOOM;
  const showRent = zoom >= RENT_LABEL_MIN_ZOOM;

  return (
    <>
      {data.features.map((feature) => {
        const area = feature.properties;
        // Leaflet crashes on a missing position (e.g. an old cached answer
        // without lat/lng), and takes the whole app with it: skip the marker.
        if (!Number.isFinite(area.lat) || !Number.isFinite(area.lng))
          return null;

        const rent = area.headline_rent;
        const focused = area.id === focusId;
        return (
          <Marker
            key={area.id}
            position={[area.lat, area.lng]}
            icon={makeMarkerIcon({
              kind: "suburb",
              label: rent && showRent ? `$${rent.median}` : null,
              focused,
              compact,
            })}
            zIndexOffset={focused ? Z_FOCUSED : Z_SUBURB}
            eventHandlers={{
              click: () => onSuburbClick(area.id),
              mouseover: () => onSuburbHover(area.id),
              mouseout: () => onSuburbHover(null),
            }}
          >
            <Tooltip direction="top">
              {area.name}
              {rent && (
                <>
                  {" · "}
                  <strong>${rent.median}</strong>/week
                </>
              )}
            </Tooltip>
          </Marker>
        );
      })}
    </>
  );
}
