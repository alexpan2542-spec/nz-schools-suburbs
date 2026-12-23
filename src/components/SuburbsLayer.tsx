import { GeoJSON, Pane } from "react-leaflet";
import type { StyleFunction } from "leaflet";
import { fetchAreasInBbox } from "../api/areas";
import { useBboxData } from "../hooks/useBboxData";
import { useMapBbox } from "../hooks/useMapBbox";
import type { AreaProperties } from "../types/areas";

type SuburbsLayerProps = {
  /** The suburb picked in the search: dashed dark-grey border, no fill */
  highlightId?: number;
  /** The suburb clicked on the map (its house marker): blue dashed boundary */
  focusId?: number | null;
  /** The suburb whose house marker the mouse is over: blue dashed boundary */
  hoverId?: number | null;
  /** true = draw only the highlighted, clicked and hovered suburbs, not the others */
  onlyHighlighted?: boolean;
};

/**
 * Suburb (SA2) outlines for the visible map area. No names on the map:
 * the house markers (RentLayer) show them on hover.
 * Must be inside <MapContainer>.
 */
export default function SuburbsLayer({
  highlightId,
  focusId = null,
  hoverId = null,
  onlyHighlighted = false,
}: SuburbsLayerProps) {
  const bbox = useMapBbox(); // changes after every move or zoom, so this re-renders
  const { data, key } = useBboxData(fetchAreasInBbox, bbox);
  if (!data) return null;

  const features = onlyHighlighted
    ? data.features.filter(
        (f) =>
          f.properties.id === highlightId ||
          f.properties.id === focusId ||
          f.properties.id === hoverId,
      )
    : data.features;
  if (features.length === 0) return null;
  const collection = { ...data, features }; // same shape, maybe fewer features

  const style: StyleFunction<AreaProperties> = (feature) => {
    const id = feature?.properties.id;
    if (id === hoverId || id === focusId) {
      // Mouse over its house marker, or the marker was clicked: the same blue
      // dashed line, not filled (like school zones: hovered = selected look)
      return { color: "#1a73e8", weight: 5, dashArray: "10 8", fill: false };
    }
    if (id === highlightId) {
      // The suburb picked in the search: a dashed dark-grey border, no fill,
      // so the markers and zones inside it stay easy to see.
      // (The other suburbs: thinner, lighter, shorter dashes.)
      return { color: "#3c4043", weight: 5, dashArray: "12 8", fill: false };
    }
    return { color: "#5f6368", weight: 3, dashArray: "6 6", fill: false };
  };

  return (
    // A pane below Leaflet's normal shapes (z-index 400), so school zones and
    // markers are drawn on top of the suburb outlines.
    <Pane name="suburbs" style={{ zIndex: 350 }}>
      <GeoJSON
        // <GeoJSON> reads its data only when created: a new key = redraw with new data
        key={`${key}-${highlightId}-${focusId}-${hoverId}-${onlyHighlighted}`}
        data={collection}
        style={style}
        interactive={false} // outlines only: clicks go through to the map
      />
    </Pane>
  );
}
