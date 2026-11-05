"use client";

import type { Map as LeafletMap } from "leaflet";
import { createContext } from "react";

/**
 * Drawing tools that `GeoMap` can put the map into.
 */
export type GeoMapDrawMode = "circle" | "polygon" | "rectangle" | "polyline";

/**
 * Shared state of a `GeoMap`, provided by `GeoMapProvider`.
 */
export interface GeoMapContextValue {
  /**
   * The Leaflet map instance, or `null` until `GeoMap` has mounted.
   */
  map: LeafletMap | null;
  /**
   * Registers the Leaflet map instance. Called by `GeoMap`.
   */
  setMap: (map: LeafletMap | null) => void;
  /**
   * Name of the active base layer.
   */
  baseLayer: string | null;
  /**
   * Switches the active base layer.
   */
  setBaseLayer: (name: string | null) => void;
  /**
   * Id of the device the map is following.
   */
  focus: string | null;
  /**
   * Follows the device with the given id, or stops following if `null`.
   */
  setFocus: (id: string | null) => void;
  /**
   * Active drawing tool, or `null` when not drawing.
   */
  drawMode: GeoMapDrawMode | null;
  /**
   * Switches the active drawing tool.
   */
  setDrawMode: (mode: GeoMapDrawMode | null) => void;
}

/**
 * Context holding the state of the nearest `GeoMapProvider`.
 */
const geoMapContext = createContext<GeoMapContextValue | null>(null);

export default geoMapContext;
