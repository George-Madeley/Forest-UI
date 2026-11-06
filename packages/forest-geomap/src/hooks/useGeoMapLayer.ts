"use client";

import useControlled from "@mui/utils/useControlled";
import useEventCallback from "@mui/utils/useEventCallback";
import { GridLayer, Layer } from "leaflet";
import { useEffect, useMemo } from "react";

import { GeoMapLayerKind } from "../contexts/geoMapContext";
import type { GeoMapOfflineStrategy } from "../utils/geoMapOffline";
import type { GeoMapOfflineSource } from "../utils/geoMapTiles";
import useGeoMap from "./useGeoMap";

/**
 * Props shared by every GeoMap layer component.
 */
export interface GeoMapLayerProps {
  /**
   * Unique name of the layer. Used to select the base layer.
   */
  name: string;
  /**
   * Label shown in the layer control.
   * @default name
   */
  title?: string;
  /**
   * Whether the layer is a base layer. Only one base layer is shown at a time.
   * Overlays are toggled independently and drawn on top.
   * @default true
   */
  base?: boolean;
  /**
   * Whether an overlay is shown. Makes visibility controlled. Ignored for base
   * layers.
   */
  visible?: boolean;
  /**
   * Initial visibility of an overlay when uncontrolled.
   * @default true
   */
  defaultVisible?: boolean;
  /**
   * Called when an overlay is shown or hidden from the layer control.
   */
  onVisibleChange?: (visible: boolean) => void;
  /**
   * Attribution shown in the map's attribution control while the layer is
   * visible.
   */
  attribution?: string;
  /**
   * Minimum zoom level the layer is shown at.
   */
  minZoom?: number;
  /**
   * Maximum zoom level the layer is shown at.
   */
  maxZoom?: number;
  /**
   * Opacity of the layer, from 0 to 1.
   * @default 1
   */
  opacity?: number;
  /**
   * Stacking order among tile layers.
   * @default 1 for base layers, 10 for overlays
   */
  zIndex?: number;
  /**
   * Loads tiles saved for offline use, under this layer's `name`.
   * `"cache-first"` uses saved tiles before the network; `"network-first"`
   * only uses them when the network fails. Save tiles with
   * `GeoMapDownloadControl` or `useGeoMapOffline`. PMTiles vector layers can't
   * be saved.
   * @default false
   */
  offline?: GeoMapOfflineStrategy | false;
}

/** Source of mount order for registered layers. */
let nextOrder = 0;

/**
 * Registers a Leaflet layer with the nearest `GeoMapProvider`, which adds it to
 * and removes it from the map. Use it to build custom layer components.
 * @param layer - The Leaflet layer. Memoise it; a new instance re-registers.
 * @param kind - The kind of layer.
 * @param props - The layer component's props.
 * @param offline - How to download the layer's tiles, if it supports it.
 */
export default function useGeoMapLayer(
  layer: Layer,
  kind: GeoMapLayerKind,
  props: GeoMapLayerProps,
  offline?: GeoMapOfflineSource
): void {
  /** Shared map state. */
  const { registerLayer } = useGeoMap();
  /** Mount order, fixed for the component's lifetime. */
  const order = useMemo(() => nextOrder++, []);
  /** Overlay visibility. */
  const [visible, setVisibleState] = useControlled({
    controlled: props.visible,
    default: props.defaultVisible ?? true,
    name: "GeoMapLayer",
    state: "visible",
  });

  /** Name of the layer. */
  const { name } = props;
  /** Label shown in the layer control. */
  const title = props.title ?? name;
  /** Whether the layer is a base layer. */
  const base = props.base ?? true;

  /**
   * Shows or hides the overlay. Stable, so an inline `onVisibleChange` doesn't
   * re-register the layer on every render.
   * @param value - Whether the overlay is visible.
   */
  const setVisible = useEventCallback((value: boolean) => {
    setVisibleState(value);
    props.onVisibleChange?.(value);
  });

  useEffect(
    () =>
      registerLayer({
        name,
        title,
        kind,
        base,
        visible,
        setVisible,
        layer,
        order,
        offline,
      }),
    [
      registerLayer,
      name,
      title,
      kind,
      base,
      visible,
      setVisible,
      layer,
      order,
      offline,
    ]
  );

  useEffect(() => () => void layer.remove(), [layer]);

  /** Opacity and stacking order, applied without recreating the layer. */
  const { opacity, zIndex } = props;
  useEffect(() => {
    if (!(layer instanceof GridLayer)) return;
    layer.setOpacity(opacity ?? 1);
    layer.setZIndex(zIndex ?? (base ? 1 : 10));
  }, [layer, opacity, zIndex, base]);
}
