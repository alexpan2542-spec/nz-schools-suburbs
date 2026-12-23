import { useState } from "react";
import { useMap, useMapEvents } from "react-leaflet";

/**
 * The map's current zoom, updated when a zoom ends.
 * Only works inside <MapContainer> (it uses react-leaflet's useMap).
 */
export function useMapZoom(): number {
  const map = useMap();
  const [zoom, setZoom] = useState(() => map.getZoom());

  useMapEvents({
    zoomend: () => setZoom(map.getZoom()),
  });

  return zoom;
}
