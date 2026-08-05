import { useCallback, useEffect, useState } from "react";

import type { Coords } from "./doctors-directory";

const KEY = "glowverse-coords";

/** Browser geolocation with session persistence so in-app pages share it. */
export function useUserLocation() {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [status, setStatus] = useState<"idle" | "locating" | "granted" | "denied">("idle");

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(KEY);
      if (stored) {
        setCoords(JSON.parse(stored) as Coords);
        setStatus("granted");
      }
    } catch {
      /* ignore */
    }
  }, []);

  const request = useCallback(() => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setStatus("denied");
      return;
    }
    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const next = { lat: position.coords.latitude, lng: position.coords.longitude };
        setCoords(next);
        setStatus("granted");
        try {
          window.sessionStorage.setItem(KEY, JSON.stringify(next));
        } catch {
          /* ignore */
        }
      },
      () => setStatus("denied"),
      { timeout: 8000 },
    );
  }, []);

  return { coords, status, request };
}
