"use client";

import { useEffect, useState } from "react";

/**
 * The user's position, from the browser.
 */
export interface GeoMapUserLocation {
  /** Latitude in degrees. */
  latitude: number;
  /** Longitude in degrees. */
  longitude: number;
  /** Radius of the position's uncertainty in metres. */
  accuracy: number;
  /** Direction of travel in degrees clockwise from true north, when moving. */
  heading?: number;
  /** Time of the fix as Unix milliseconds. */
  timestamp: number;
}

/**
 * What `useGeoMapUserLocation` reports.
 */
export interface GeoMapUserLocationState {
  /** The latest position, or null while there is none or tracking is off. */
  location: GeoMapUserLocation | null;
  /**
   * Why there is no position: the browser has no geolocation (it needs HTTPS,
   * or the page on localhost), the user denied it, or it failed.
   */
  error?: string;
}

/**
 * Tracks the user's position for a map to draw, e.g. with a `GeoMapDevice`.
 * Asks the browser for permission the first time it is enabled.
 * @param enabled - Whether to track the position.
 * @returns The latest position, or why there is none.
 */
export default function useGeoMapUserLocation(
  enabled = true
): GeoMapUserLocationState {
  /** Whether the browser offers geolocation on this page. */
  const supported =
    typeof navigator !== "undefined" && Boolean(navigator.geolocation);
  /** Latest position or error from the browser. */
  const [state, setState] = useState<GeoMapUserLocationState>({
    location: null,
  });

  useEffect(() => {
    if (!enabled || !supported) return;
    /** Handle of the browser's position watch. */
    const watch = navigator.geolocation.watchPosition(
      ({ coords, timestamp }) =>
        setState({
          location: {
            latitude: coords.latitude,
            longitude: coords.longitude,
            accuracy: coords.accuracy,
            heading:
              coords.heading === null || Number.isNaN(coords.heading)
                ? undefined
                : coords.heading,
            timestamp,
          },
        }),
      (error) => setState((current) => ({ ...current, error: error.message })),
      { enableHighAccuracy: true }
    );
    return () => {
      navigator.geolocation.clearWatch(watch);
      setState({ location: null });
    };
  }, [enabled, supported]);

  if (!enabled) return { location: null };
  if (!supported) {
    return {
      location: null,
      error: "This browser cannot share your location here",
    };
  }
  return state;
}
