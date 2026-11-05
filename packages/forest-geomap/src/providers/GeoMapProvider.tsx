"use client";

import useControlled from "@mui/utils/useControlled";
import type { Map as LeafletMap } from "leaflet";
import { ReactNode, useCallback, useEffect, useMemo, useState } from "react";

import geoMapContext, {
  GeoMapContextValue,
  GeoMapDrawMode,
  GeoMapLayerEntry,
} from "../contexts/geoMapContext";

/**
 * GeoMap Provider Props
 */
export interface GeoMapProviderProps {
  /**
   * Name of the active base layer. Makes the base layer controlled.
   */
  baseLayer?: string | null;
  /**
   * Initial base layer when uncontrolled. When `null`, the first registered
   * base layer is used.
   * @default null
   */
  defaultBaseLayer?: string | null;
  /**
   * Called when the active base layer changes.
   */
  onBaseLayerChange?: (name: string | null) => void;
  /**
   * Id of the followed device. Makes the focus controlled.
   */
  focus?: string | null;
  /**
   * Initial followed device when uncontrolled.
   * @default null
   */
  defaultFocus?: string | null;
  /**
   * Called when the followed device changes, including when the user drags
   * the map and focus is released.
   */
  onFocusChange?: (id: string | null) => void;
  /**
   * Active drawing tool. Makes the draw mode controlled.
   */
  drawMode?: GeoMapDrawMode | null;
  /**
   * Initial drawing tool when uncontrolled.
   * @default null
   */
  defaultDrawMode?: GeoMapDrawMode | null;
  /**
   * Called when the drawing tool changes.
   */
  onDrawModeChange?: (mode: GeoMapDrawMode | null) => void;
  /**
   * The map and any controls that share its state.
   */
  children?: ReactNode;
}

/**
 * Holds the state of a `GeoMap`. Wrap a `GeoMap` and any controls that live
 * outside of it in one provider so they share state. A `GeoMap` without a
 * provider creates its own.
 */
export default function GeoMapProvider(props: GeoMapProviderProps) {
  /** The Leaflet map registered by `GeoMap`. */
  const [map, setMap] = useState<LeafletMap | null>(null);

  /** Registered layers, sorted by mount order. */
  const [layers, setLayers] = useState<GeoMapLayerEntry[]>([]);

  /**
   * Registers a layer, replacing any with the same name.
   * @param entry - The layer to register.
   * @returns a function that unregisters the layer.
   */
  const registerLayer = useCallback((entry: GeoMapLayerEntry) => {
    setLayers((prev) =>
      [...prev.filter((l) => l.name !== entry.name), entry].sort(
        (a, b) => a.order - b.order
      )
    );
    return () => setLayers((prev) => prev.filter((l) => l !== entry));
  }, []);

  /** Chosen base layer, which may not be registered. */
  const [chosenBaseLayer, setBaseLayerState] = useControlled({
    controlled: props.baseLayer,
    default: props.defaultBaseLayer ?? null,
    name: "GeoMapProvider",
    state: "baseLayer",
  });
  /** Followed device. */
  const [focus, setFocusState] = useControlled({
    controlled: props.focus,
    default: props.defaultFocus ?? null,
    name: "GeoMapProvider",
    state: "focus",
  });
  /** Active drawing tool. */
  const [drawMode, setDrawModeState] = useControlled({
    controlled: props.drawMode,
    default: props.defaultDrawMode ?? null,
    name: "GeoMapProvider",
    state: "drawMode",
  });

  /** Chosen base layer if registered, otherwise the first base layer. */
  const baseLayer = layers.some((l) => l.base && l.name === chosenBaseLayer)
    ? chosenBaseLayer
    : (layers.find((l) => l.base)?.name ?? null);

  useEffect(() => {
    if (!map) return;
    for (const entry of layers) {
      /** Whether the layer should currently be on the map. */
      const show = entry.base ? entry.name === baseLayer : entry.visible;
      if (show && !map.hasLayer(entry.layer)) map.addLayer(entry.layer);
      else if (!show && map.hasLayer(entry.layer)) map.removeLayer(entry.layer);
    }
  }, [map, layers, baseLayer]);

  /** Change callbacks, destructured so the memo can depend on them. */
  const { onBaseLayerChange, onFocusChange, onDrawModeChange } = props;

  /** Context value, stable while the state is unchanged. */
  const value = useMemo<GeoMapContextValue>(
    () => ({
      map,
      setMap,
      layers,
      registerLayer,
      baseLayer,
      /**
       * Switches the active base layer.
       * @param name - Name of the base layer.
       */
      setBaseLayer: (name) => {
        setBaseLayerState(name);
        onBaseLayerChange?.(name);
      },
      focus,
      /**
       * Sets the followed device.
       * @param id - Id of the device.
       */
      setFocus: (id) => {
        setFocusState(id);
        onFocusChange?.(id);
      },
      drawMode,
      /**
       * Sets the active drawing tool.
       * @param mode - The drawing tool.
       */
      setDrawMode: (mode) => {
        setDrawModeState(mode);
        onDrawModeChange?.(mode);
      },
    }),
    [
      map,
      layers,
      registerLayer,
      baseLayer,
      focus,
      drawMode,
      setBaseLayerState,
      setFocusState,
      setDrawModeState,
      onBaseLayerChange,
      onFocusChange,
      onDrawModeChange,
    ]
  );

  return (
    <geoMapContext.Provider value={value}>
      {props.children}
    </geoMapContext.Provider>
  );
}
