"use client";

import useControlled from "@mui/utils/useControlled";
import type { Map as LeafletMap } from "leaflet";
import { ReactNode, useMemo, useState } from "react";

import geoMapContext, {
  GeoMapContextValue,
  GeoMapDrawMode,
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

  /** Active base layer. */
  const [baseLayer, setBaseLayerState] = useControlled({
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

  /** Change callbacks, destructured so the memo can depend on them. */
  const { onBaseLayerChange, onFocusChange, onDrawModeChange } = props;

  /** Context value, stable while the state is unchanged. */
  const value = useMemo<GeoMapContextValue>(
    () => ({
      map,
      setMap,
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
