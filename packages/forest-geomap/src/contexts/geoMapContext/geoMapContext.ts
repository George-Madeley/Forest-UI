"use client";

import type { LatLngBounds, Layer, Map as LeafletMap } from "leaflet";
import { createContext } from "react";

import type { GeoMapOfflineSource } from "../../utils/geoMapTiles";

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
  /**
   * How to download the layer's tiles, if it supports offline use.
   */
  offline?: GeoMapOfflineSource;
}

/**
 * Kinds of feature that can be fitted into view.
 */
export type GeoMapFeatureKind = "shape" | "device";

/**
 * A shape or device registered with a `GeoMapProvider`.
 */
export interface GeoMapFeatureEntry {
  /**
   * Unique id of the feature.
   */
  id: string;
  /**
   * The kind of feature.
   */
  kind: GeoMapFeatureKind;
  /**
   * Returns the feature's current bounds, or `null` if it has none.
   */
  getBounds: () => LatLngBounds | null;
  /**
   * Removes a vertex from an editable polygon or polyline.
   */
  deleteVertex?: (index: number) => void;
}

/**
 * A selected vertex of an editable shape.
 */
export interface GeoMapSelectedVertex {
  /**
   * Id of the shape.
   */
  shape: string;
  /**
   * Index of the vertex.
   */
  index: number;
}

/**
 * Options of {@link GeoMapContextValue.fitFeatures}.
 */
export interface GeoMapFitOptions {
  /**
   * Kinds of feature to fit.
   * @default ["shape", "device"]
   */
  kinds?: GeoMapFeatureKind[];
  /**
   * Padding around the features in pixels.
   * @default 20
   */
  padding?: number;
  /**
   * Maximum zoom level to fit to, so a single point isn't zoomed in fully.
   * @default 16
   */
  maxZoom?: number;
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
  /**
   * Registers a shape or device so it can be fitted into view.
   * @returns a function that unregisters the feature.
   */
  registerFeature: (entry: GeoMapFeatureEntry) => () => void;
  /**
   * Fits the registered shapes and/or devices into view.
   * @returns `false` if there was nothing to fit.
   */
  fitFeatures: (options?: GeoMapFitOptions) => boolean;
  /**
   * The selected vertex of an editable shape.
   */
  selectedVertex: GeoMapSelectedVertex | null;
  /**
   * Selects a vertex, or clears the selection with `null`.
   */
  setSelectedVertex: (vertex: GeoMapSelectedVertex | null) => void;
  /**
   * Deletes the selected vertex, if its shape allows it.
   */
  deleteSelectedVertex: () => void;
}

/**
 * Context holding the state of the nearest `GeoMapProvider`.
 */
const geoMapContext = createContext<GeoMapContextValue | null>(null);

export default geoMapContext;
