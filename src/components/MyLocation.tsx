import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Circle, CircleMarker, Pane, useMap } from "react-leaflet";
import L from "leaflet";
import "./MyLocation.css";
import { useGeolocation } from "../hooks/useGeolocation";
import { MY_LOCATION_ICON_PATH } from "../constants/icons";
import {
  AUCKLAND,
  AUCKLAND_ZOOM,
  LOCATE_DELAY_MS,
  MY_LOCATION_ZOOM,
  NZ_BOUNDS,
} from "../constants/map";
import type { GeoPosition } from "../types/geolocation";

const DOT_COLOUR = "#e8710a"; // orange: blue is already used by the rent markers
const MESSAGE_MS = 6000;

const MESSAGES = {
  denied:
    "Location is blocked. To use it, click the icon at the left of the address bar and allow location for this site.",
  error: "Couldn't find your location. Please try again.",
  unavailable: "This browser can't share your location.",
  outside: "You seem to be outside New Zealand.",
};

function inNz({ lat, lng }: GeoPosition): boolean {
  return (
    lat >= NZ_BOUNDS.minLat &&
    lat <= NZ_BOUNDS.maxLat &&
    lng >= NZ_BOUNDS.minLng &&
    lng <= NZ_BOUNDS.maxLng
  );
}

type MyLocationProps = {
  /** The user picked something in the search: the first-open move must not run */
  hasSearched: boolean;
};

/**
 * Everything about the user's location, on the map:
 * - When the map opens: ask for location (after the map is drawn) and centre
 *   on it. Can't use it (blocked, failed, outside NZ)? Go to Auckland.
 * - A button under the + / − buttons: back to my location (asks again each time).
 * - An orange dot with a light circle (how accurate the position is).
 * Must be inside <MapContainer> (uses useMap).
 */
export default function MyLocation({ hasSearched }: MyLocationProps) {
  const map = useMap();
  const { status, position, locate } = useGeolocation();
  const [message, setMessage] = useState<string | null>(null);
  const messageTimer = useRef<number | undefined>(undefined);

  // The user already moved the map or searched: the first-open answer comes
  // too late, so it must not pull the map away from what they are looking at.
  const userActed = useRef(false);
  useEffect(() => {
    if (hasSearched) userActed.current = true;
  }, [hasSearched]);

  // First open: ask once the map is drawn, so the user sees a working map
  // before the browser's popup. An effect is right here: it talks to the
  // browser and to Leaflet (outside React), once, when the map appears.
  useEffect(() => {
    const markActed = () => {
      userActed.current = true;
    };
    map.on("dragstart zoomstart", markActed);

    let cancelled = false;
    let timer: number | undefined;
    map.whenReady(() => {
      timer = window.setTimeout(async () => {
        const result = await locate();
        if (cancelled || userActed.current) return;
        if (result.ok && inNz(result.position)) {
          map.flyTo(
            [result.position.lat, result.position.lng],
            MY_LOCATION_ZOOM,
            { duration: 1 },
          );
        } else {
          map.flyTo(AUCKLAND, AUCKLAND_ZOOM, { duration: 1 });
        }
      }, LOCATE_DELAY_MS);
    });

    return () => {
      // React (StrictMode) runs effects twice in development: clean up fully
      cancelled = true;
      window.clearTimeout(timer);
      map.off("dragstart zoomstart", markActed);
    };
  }, [map, locate]);

  function showMessage(text: string) {
    setMessage(text);
    window.clearTimeout(messageTimer.current);
    messageTimer.current = window.setTimeout(
      () => setMessage(null),
      MESSAGE_MS,
    );
  }

  // The button: ask the browser every time (it shows the popup again if it
  // still may; once blocked, only the browser settings can change that).
  async function handleLocateClick() {
    setMessage(null);
    const result = await locate();
    if (!result.ok) {
      showMessage(MESSAGES[result.reason]);
      return;
    }
    if (!inNz(result.position)) {
      showMessage(MESSAGES.outside);
      return;
    }
    map.flyTo(
      [result.position.lat, result.position.lng],
      Math.max(map.getZoom(), MY_LOCATION_ZOOM),
      {
        duration: 1,
      },
    );
  }

  return (
    <>
      <LocateButton
        status={status}
        message={message}
        onClick={handleLocateClick}
      />

      {position && inNz(position) && (
        // Its own pane: above suburb outlines and zones, below the markers.
        // Not clickable, so it never blocks a click on a marker.
        <Pane name="my-location" style={{ zIndex: 390 }}>
          {position.accuracy < 2000 && (
            <Circle
              center={[position.lat, position.lng]}
              radius={position.accuracy}
              interactive={false}
              pathOptions={{
                color: DOT_COLOUR,
                weight: 1,
                fillColor: DOT_COLOUR,
                fillOpacity: 0.12,
              }}
            />
          )}
          <CircleMarker
            center={[position.lat, position.lng]}
            radius={7}
            interactive={false}
            pathOptions={{
              color: "#fff",
              weight: 3,
              fillColor: DOT_COLOUR,
              fillOpacity: 1,
            }}
          />
        </Pane>
      )}
    </>
  );
}

type LocateButtonProps = {
  status: ReturnType<typeof useGeolocation>["status"];
  message: string | null;
  onClick: () => void;
};

/**
 * A real Leaflet control (L.Control) in the bottom-right corner, so Leaflet
 * stacks it with the zoom buttons. React draws the button into the
 * control's <div> with a portal.
 */
function LocateButton({ status, message, onClick }: LocateButtonProps) {
  const map = useMap();

  // Created once. Clicks and scrolls on it must not reach the map
  // (a click would count as a map click; a scroll would zoom).
  const [container] = useState(() => {
    const div = L.DomUtil.create(
      "div",
      "leaflet-bar leaflet-control locate-control",
    );
    L.DomEvent.disableClickPropagation(div);
    L.DomEvent.disableScrollPropagation(div);
    return div;
  });

  useEffect(() => {
    const control = new L.Control({ position: "bottomright" });
    control.onAdd = () => container;
    control.addTo(map);
    return () => {
      control.remove();
    };
  }, [map, container]);

  const label =
    status === "locating" ? "Finding your location…" : "Show my location";

  return createPortal(
    <>
      <button
        type="button"
        className={`locate-control__button is-${status}`}
        onClick={onClick}
        disabled={status === "locating"}
        title={label}
        aria-label={label}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          <path d={MY_LOCATION_ICON_PATH} fill="currentColor" />
        </svg>
      </button>
      {message && (
        <p className="locate-control__message" role="status">
          {message}
        </p>
      )}
    </>,
    container,
  );
}
