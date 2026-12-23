import { useCallback, useState } from "react";
import type {
  GeoPosition,
  GeoStatus,
  LocateResult,
} from "../types/geolocation";

/**
 * The user's location from the browser (Geolocation API).
 *
 * The browser decides how: Wi-Fi networks nearby on a laptop, GPS on a phone.
 * The first call shows the browser's "Allow location?" popup. The position
 * stays in the browser: it is never sent to our API.
 *
 * locate() returns a Promise with the result, so the caller can act on it in
 * the same event handler (move the map) without a useEffect.
 */
export function useGeolocation() {
  const [status, setStatus] = useState<GeoStatus>("idle");
  const [position, setPosition] = useState<GeoPosition | null>(null);

  const locate = useCallback((): Promise<LocateResult> => {
    return new Promise((resolve) => {
      if (!("geolocation" in navigator)) {
        setStatus("unavailable");
        resolve({ ok: false, reason: "unavailable" });
        return;
      }

      setStatus("locating");
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const found = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          };
          setPosition(found);
          setStatus("ready");
          resolve({ ok: true, position: found });
        },
        (err) => {
          // Blocked by the user (or by the OS, e.g. macOS Location Services
          // off for the browser) vs. any other problem (timeout, no signal)
          const reason =
            err.code === err.PERMISSION_DENIED ? "denied" : "error";
          setStatus(reason);
          resolve({ ok: false, reason });
        },
        // A position up to 1 minute old is fine, and comes back faster
        { timeout: 10_000, maximumAge: 60_000 },
      );
    });
  }, []);

  return { status, position, locate };
}
