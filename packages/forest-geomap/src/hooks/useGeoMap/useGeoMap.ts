"use client";

import { useContext } from "react";

import geoMapContext, {
  GeoMapContextValue,
} from "../../contexts/geoMapContext";

/**
 * Returns the state of the nearest `GeoMapProvider` or `GeoMap`.
 * @throws if called outside of a `GeoMapProvider` or `GeoMap`.
 */
export default function useGeoMap(): GeoMapContextValue {
  /** The nearest provider's state. */
  const context = useContext(geoMapContext);
  if (!context) {
    throw new Error("useGeoMap must be used within a GeoMapProvider or GeoMap");
  }
  return context;
}
