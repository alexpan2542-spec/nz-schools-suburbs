import { useState } from "react";
import { useMap, useMapEvents } from "react-leaflet";
import type { LatLngBounds } from "leaflet";

/** Map bounds -> "minLng,minLat,maxLng,maxLat", the bbox format the API expects. */
function toBbox(bounds: LatLngBounds): string {
  // 4 decimals (~10 m): small moves give the same text, so no new request
  const clamp = (value: number, limit: number) =>
    Math.max(-limit, Math.min(limit, value));
  return [
    clamp(bounds.getWest(), 180),
    clamp(bounds.getSouth(), 90),
    clamp(bounds.getEast(), 180),
    clamp(bounds.getNorth(), 90),
  ]
    .map((n) => n.toFixed(4))
    .join(",");
}

/**
 * The visible map area as a bbox string, updated when the user stops moving
 * the map ("moveend" also fires at the end of flyTo).
 *
 * Only works inside <MapContainer> (it uses react-leaflet's useMap).
 */
export function useMapBbox(): string {
  const map = useMap();
  const [bbox, setBbox] = useState(() => toBbox(map.getBounds()));

  useMapEvents({
    moveend: () => setBbox(toBbox(map.getBounds())),
  });

  return bbox;
}
