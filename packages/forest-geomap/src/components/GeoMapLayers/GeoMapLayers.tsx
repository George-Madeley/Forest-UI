"use client";

import { useThemeProps } from "@mui/material/styles";
import { ComponentType, useEffect } from "react";

import type { GeoMapLayerKind } from "../../contexts/geoMapContext";
import type { GeoMapLayerProps } from "../../hooks/useGeoMapLayer";
import {
  defaultLayerTypeLabels,
  GeoMapLayerSource,
  hashLayerSource,
  layerSourceTitle,
  layerUrlHost,
  osmAttribution,
  osmLayerSource,
  parseLayerUrl,
} from "../../utils/geoMapLayerUrl";
import type { GeoMapOfflineStrategy } from "../../utils/geoMapOffline";
import GeoMapLayerControl from "../GeoMapLayerControl";
import GeoMapRasterLayer, {
  GeoMapRasterLayerProps,
} from "../GeoMapRasterLayer";
import GeoMapWmsLayer, { GeoMapWmsLayerProps } from "../GeoMapWmsLayer";
import GeoMapWmtsLayer, { GeoMapWmtsLayerProps } from "../GeoMapWmtsLayer";

/**
 * Checks whether a host is OpenStreetMap's, whose tiles need its attribution.
 *
 * @param host - The layer URL's host.
 * @returns Whether it is openstreetmap.org or one of its subdomains.
 */
function isOsmHost(host: string | undefined): boolean {
  return host === "openstreetmap.org" || !!host?.endsWith(".openstreetmap.org");
}

/**
 * Props `GeoMapLayers` passes to its `vector` slot, a subset of
 * `GeoMapVectorLayerProps`.
 */
export interface GeoMapLayersVectorSlotProps extends GeoMapLayerProps {
  /**
   * The tile URL template or PMTiles archive.
   */
  url: string;
}

/**
 * The layer components `GeoMapLayers` renders, by layer type.
 */
export interface GeoMapLayersSlots {
  /**
   * Component for raster layers.
   * @default GeoMapRasterLayer
   */
  raster?: ComponentType<GeoMapRasterLayerProps>;
  /**
   * Component for vector layers. Pass `GeoMapVectorLayer`, which needs the
   * optional `protomaps-leaflet` peer; vector layers are skipped without it.
   */
  vector?: ComponentType<GeoMapLayersVectorSlotProps>;
  /**
   * Component for WMS layers.
   * @default GeoMapWmsLayer
   */
  wms?: ComponentType<GeoMapWmsLayerProps>;
  /**
   * Component for WMTS layers.
   * @default GeoMapWmtsLayer
   */
  wmts?: ComponentType<GeoMapWmtsLayerProps>;
}

/**
 * GeoMap Layers Props
 */
export interface GeoMapLayersProps {
  /**
   * The layers, each shown as a base layer in order. Layers whose URL
   * `checkLayerUrl` rejects are skipped, so a list of only those shows no
   * tiles: OpenStreetMap is only shown for an empty list.
   * @default [osmLayerSource]
   */
  layers?: GeoMapLayerSource[];
  /**
   * Start of each layer's name, followed by `hashLayerSource` of the layer, so
   * tiles saved for offline use stay with their layer when layers are added,
   * removed or reordered. Maps using the same prefix share saved tiles.
   * @default "map"
   */
  namePrefix?: string;
  /**
   * Loads tiles saved for offline use, under each layer's name. See
   * `GeoMapLayerProps.offline`.
   * @default false
   */
  offline?: GeoMapOfflineStrategy | false;
  /**
   * Whether to leave out the `GeoMapLayerControl` shown when more than one
   * layer is shown.
   * @default false
   */
  hideLayerControl?: boolean;
  /**
   * Type labels for the titles of layers without a `title`, e.g. translated.
   * @default defaultLayerTypeLabels
   */
  typeLabels?: Record<GeoMapLayerKind, string>;
  /**
   * Components rendering each layer type. Vector layers are only shown with
   * `slots={{ vector: GeoMapVectorLayer }}`.
   */
  slots?: GeoMapLayersSlots;
}

/**
 * The component name used for theming and registering default props.
 */
export const geoMapLayersName = "ForestGeoMapLayers" as const;

/**
 * Shows map layers given as types and URLs, such as layers a user
 * configured, as base layers of the enclosing `GeoMap`, or OpenStreetMap when
 * there are none. Adds a layer control when it shows more than one.
 *
 * @param inProps - The layers' props.
 * @returns The layers.
 */
export default function GeoMapLayers(inProps: GeoMapLayersProps) {
  /** Props merged with the theme's default props for `ForestGeoMapLayers`. */
  const themedProps: GeoMapLayersProps = useThemeProps({
    props: inProps,
    name: geoMapLayersName,
  });
  /** Props, destructured for readability. */
  const {
    layers,
    namePrefix = "map",
    offline,
    hideLayerControl = false,
    typeLabels = defaultLayerTypeLabels,
    slots,
  } = themedProps;
  /** The components for each layer type. */
  const {
    raster: Raster = GeoMapRasterLayer,
    vector: Vector,
    wms: Wms = GeoMapWmsLayer,
    wmts: Wmts = GeoMapWmtsLayer,
  } = slots ?? {};

  /** The sources shown, or OpenStreetMap. */
  const sources = layers?.length ? layers : [osmLayerSource];
  /** Names already used, so a repeated source is shown once. */
  const names = new Set<string>();
  /** How often each title is used, to number repeats. */
  const titleCounts = new Map<string, number>();
  /** Whether a vector source is skipped for want of a `vector` slot. */
  const skippedVector =
    !Vector &&
    sources.some(
      (source) => parseLayerUrl(source.type, source.url)?.kind === "vector"
    );
  /** The layer elements. */
  const elements = sources.flatMap((source) => {
    /** The layer's props, read from its URL. */
    const parsed = parseLayerUrl(source.type, source.url);
    if (!parsed) return [];
    /** The layer's name. */
    const name = `${namePrefix}-${hashLayerSource(source)}`;
    if (names.has(name)) return [];
    names.add(name);
    /** The title, which may be shared, e.g. by two layers on a host. */
    const baseTitle = source.title ?? layerSourceTitle(source, typeLabels);
    /** How many layers have used the title, this one included. */
    const titleCount = (titleCounts.get(baseTitle) ?? 0) + 1;
    titleCounts.set(baseTitle, titleCount);
    /** Props every layer component takes. */
    const common: GeoMapLayerProps = {
      name,
      offline,
      title: titleCount > 1 ? `${baseTitle} (${titleCount})` : baseTitle,
      attribution:
        source.attribution ??
        (isOsmHost(layerUrlHost(parsed.url)) ? osmAttribution : undefined),
    };
    switch (parsed.kind) {
      case "raster":
        return [
          <Raster
            key={name}
            {...common}
            subdomains={parsed.subdomains}
            url={parsed.url}
          />,
        ];
      case "vector":
        return Vector
          ? [<Vector key={name} {...common} url={parsed.url} />]
          : [];
      case "wms":
        return [
          <Wms
            key={name}
            {...common}
            format={parsed.format}
            layers={parsed.layers}
            styles={parsed.styles}
            transparent={parsed.transparent}
            url={parsed.url}
            version={parsed.version}
          />,
        ];
      case "wmts":
        return [
          <Wmts
            key={name}
            {...common}
            format={parsed.format}
            layer={parsed.layer}
            requestEncoding={parsed.requestEncoding}
            style={parsed.style}
            tileMatrixSet={parsed.tileMatrixSet}
            url={parsed.url}
          />,
        ];
    }
  });

  useEffect(() => {
    if (skippedVector)
      console.warn(
        "GeoMapLayers: vector layers are skipped without `slots.vector`, e.g. `slots={{ vector: GeoMapVectorLayer }}`."
      );
  }, [skippedVector]);

  return (
    <>
      {elements}
      {elements.length > 1 && !hideLayerControl && <GeoMapLayerControl />}
    </>
  );
}
