"use client";

import type { Layer, Map as LeafletMap } from "leaflet";
import { createContext } from "react";

/**
 * Drawing tools that `GeoMap` can put the map into.
 */
export type GeoMapDrawMode = "circle" | "polygon" | "rectangle" | "polyline";

/**
 * Kinds of map layer that `GeoMap` provides components for.
 */
export type GeoMapLayerKind = "raster" | "vector" | "wms" | "wmts";

/**
 * A layer registered with a `GeoMapProvider`.
 */
export interface GeoMapLayerEntry {
  /**
   * Unique name of the layer within the provider.
   */
  name: string;
  /**
   * Label shown in the layer control.
   */
  title: string;
  /**
   * The kind of layer.
   */
  kind: GeoMapLayerKind;
  /**
   * Whether the layer is a base layer. Only one base layer is shown at a time;
   * overlays are shown on top of it.
   */
  base: boolean;
  /**
   * Whether an overlay is shown. Ignored for base layers.
   */
  visible: boolean;
  /**
   * Shows or hides an overlay. Ignored for base layers.
   */
  setVisible: (visible: boolean) => void;
  /**
   * The Leaflet layer.
   */
  layer: Layer;
  /**
   * Mount order of the layer, used to keep the layer list stable.
   */
  order: number;
}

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
   * Registered layers, in mount order.
   */
  layers: GeoMapLayerEntry[];
  /**
   * Registers a layer, replacing any layer with the same name.
   * @returns a function that unregisters the layer.
   */
  registerLayer: (entry: GeoMapLayerEntry) => () => void;
  /**
   * Name of the active base layer. Falls back to the first registered base
   * layer when none has been chosen.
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
