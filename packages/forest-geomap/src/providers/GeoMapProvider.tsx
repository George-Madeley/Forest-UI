"use client";

import useControlled from "@mui/utils/useControlled";
import useEventCallback from "@mui/utils/useEventCallback";
import {
  latLngBounds,
  Layer,
  LeafletKeyboardEvent,
  Map as LeafletMap,
} from "leaflet";
import {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import geoMapContext, {
  GeoMapContextValue,
  GeoMapDrawMode,
  GeoMapFeatureEntry,
  GeoMapFitOptions,
  GeoMapLayerEntry,
  GeoMapSelectedVertex,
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

  /** Mount order of the component that owns each layer name. */
  const layerOwners = useRef(new Map<string, number>());

  /**
   * Registers a layer, replacing any with the same name.
   * @param entry - The layer to register.
   * @returns a function that unregisters the layer.
   */
  const registerLayer = useCallback((entry: GeoMapLayerEntry) => {
    /** Mount order of the component already using this name, if any. */
    const owner = layerOwners.current.get(entry.name);
    if (owner !== undefined && owner !== entry.order)
      console.warn(
        `GeoMap: more than one layer is named "${entry.name}". Layer names must be unique; the earlier layer is removed from the map.`
      );
    layerOwners.current.set(entry.name, entry.order);
    setLayers((prev) =>
      [...prev.filter((l) => l.name !== entry.name), entry].sort(
        (a, b) => a.order - b.order
      )
    );
    return () => {
      if (layerOwners.current.get(entry.name) === entry.order)
        layerOwners.current.delete(entry.name);
      setLayers((prev) => prev.filter((l) => l !== entry));
    };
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

  /** Registered shapes and devices, keyed by id. Read on demand. */
  const features = useRef(new Map<string, GeoMapFeatureEntry>());

  /**
   * Registers a shape or device.
   * @param entry - The feature to register.
   * @returns a function that unregisters the feature.
   */
  const registerFeature = useCallback((entry: GeoMapFeatureEntry) => {
    features.current.set(entry.id, entry);
    return () => {
      if (features.current.get(entry.id) === entry)
        features.current.delete(entry.id);
    };
  }, []);

  /**
   * Fits the registered features into view.
   * @param options - Which features to fit and how.
   * @returns `false` if there was nothing to fit.
   */
  const fitFeatures = useCallback(
    (options?: GeoMapFitOptions) => {
      if (!map) return false;
      /** Kinds of feature to include. */
      const kinds = options?.kinds ?? ["shape", "device"];
      /** Combined bounds of the features. */
      const bounds = latLngBounds([]);
      for (const feature of features.current.values()) {
        if (!kinds.includes(feature.kind)) continue;
        /** Bounds of this feature. */
        const featureBounds = feature.getBounds();
        if (featureBounds?.isValid()) bounds.extend(featureBounds);
      }
      if (!bounds.isValid()) return false;
      /** Padding in pixels. */
      const padding = options?.padding ?? 20;
      map.fitBounds(bounds, {
        padding: [padding, padding],
        maxZoom: options?.maxZoom ?? 16,
      });
      return true;
    },
    [map]
  );

  /** The selected vertex of an editable shape. */
  const [selectedVertex, setSelectedVertex] =
    useState<GeoMapSelectedVertex | null>(null);

  /** Deletes the selected vertex through its shape. */
  const deleteSelectedVertex = useCallback(() => {
    if (!selectedVertex) return;
    features.current
      .get(selectedVertex.shape)
      ?.deleteVertex?.(selectedVertex.index);
    setSelectedVertex(null);
  }, [selectedVertex]);

  useEffect(() => {
    if (!map || !selectedVertex) return;
    /** Clears the selection when the map is clicked. */
    const clear = () => setSelectedVertex(null);
    /**
     * Deletes or deselects the vertex from the keyboard.
     * @param event - The keyboard event.
     */
    const onKeyDown = (event: LeafletKeyboardEvent) => {
      /** The pressed key. */
      const key = event.originalEvent.key;
      if (key === "Delete" || key === "Backspace") deleteSelectedVertex();
      else if (key === "Escape") clear();
    };
    map.on("click", clear);
    map.on("keydown", onKeyDown);
    return () => {
      map.off("click", clear);
      map.off("keydown", onKeyDown);
    };
  }, [map, selectedVertex, deleteSelectedVertex]);

  /** Chosen base layer if registered, otherwise the first base layer. */
  const baseLayer = layers.some((l) => l.base && l.name === chosenBaseLayer)
    ? chosenBaseLayer
    : (layers.find((l) => l.base)?.name ?? null);

  /** Layers this provider has added to the map. */
  const addedLayers = useRef(new Set<Layer>());

  useEffect(() => {
    if (!map) return;
    /** Layers that are registered. */
    const registered = new Set(layers.map((entry) => entry.layer));
    // A layer replaced by another of the same name is no longer registered.
    for (const layer of addedLayers.current)
      if (!registered.has(layer)) {
        map.removeLayer(layer);
        addedLayers.current.delete(layer);
      }
    for (const entry of layers) {
      /** Whether the layer should currently be on the map. */
      const show = entry.base ? entry.name === baseLayer : entry.visible;
      if (show && !map.hasLayer(entry.layer)) {
        map.addLayer(entry.layer);
        addedLayers.current.add(entry.layer);
      } else if (!show && map.hasLayer(entry.layer)) {
        map.removeLayer(entry.layer);
        addedLayers.current.delete(entry.layer);
      }
    }
  }, [map, layers, baseLayer]);

  // Event callbacks keep the setters stable when the change callbacks are
  // inline functions, so the context doesn't change on every parent render.
  /**
   * Switches the active base layer.
   * @param name - Name of the base layer.
   */
  const setBaseLayer = useEventCallback((name: string | null) => {
    setBaseLayerState(name);
    props.onBaseLayerChange?.(name);
  });
  /**
   * Sets the followed device.
   * @param id - Id of the device.
   */
  const setFocus = useEventCallback((id: string | null) => {
    setFocusState(id);
    props.onFocusChange?.(id);
  });
  /**
   * Sets the active drawing tool.
   * @param mode - The drawing tool.
   */
  const setDrawMode = useEventCallback((mode: GeoMapDrawMode | null) => {
    setDrawModeState(mode);
    props.onDrawModeChange?.(mode);
  });

  /** Context value, stable while the state is unchanged. */
  const value = useMemo<GeoMapContextValue>(
    () => ({
      map,
      setMap,
      layers,
      registerLayer,
      baseLayer,
      setBaseLayer,
      focus,
      setFocus,
      drawMode,
      setDrawMode,
      registerFeature,
      fitFeatures,
      selectedVertex,
      setSelectedVertex,
      deleteSelectedVertex,
    }),
    [
      map,
      layers,
      registerLayer,
      baseLayer,
      focus,
      drawMode,
      setBaseLayer,
      setFocus,
      setDrawMode,
      registerFeature,
      fitFeatures,
      selectedVertex,
      deleteSelectedVertex,
    ]
  );

  return (
    <geoMapContext.Provider value={value}>
      {props.children}
    </geoMapContext.Provider>
  );
}
