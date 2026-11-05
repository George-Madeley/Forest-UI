"use client";

import { useThemeProps } from "@mui/material/styles";
import { CRS, tileLayer } from "leaflet";
import { useMemo } from "react";

import useGeoMapLayer, { GeoMapLayerProps } from "../../hooks/useGeoMapLayer";
import { definedOptions } from "../../utils/geoMap";
import {
  enableOfflineTiles,
  tileLayerOfflineSource,
  wmsTileUrl,
} from "../../utils/geoMapOffline";

/**
 * GeoMap WMS Layer Props
 */
export interface GeoMapWmsLayerProps extends GeoMapLayerProps {
  /**
   * Base URL of the WMS service, without `GetMap` parameters.
   */
  url: string;
  /**
   * Comma-separated WMS layer names to request.
   */
  layers: string;
  /**
   * Comma-separated WMS style names.
   * @default ""
   */
  styles?: string;
  /**
   * Image format to request.
   * @default "image/png"
   */
  format?: string;
  /**
   * Whether to request transparent images. Enable for overlays.
   * @default false
   */
  transparent?: boolean;
  /**
   * WMS version.
   * @default "1.1.1"
   */
  version?: string;
  /**
   * Coordinate reference system used for the `GetMap` bounding box. Defaults
   * to the map's CRS (EPSG:3857). Servers that only support EPSG:4326 need
   * `CRS.EPSG4326`; images are then slightly stretched north–south.
   */
  crs?: CRS;
  /**
   * Whether to send parameter names in upper case.
   * @default false
   */
  uppercase?: boolean;
  /**
   * Tile size in pixels. Larger tiles mean fewer requests.
   * @default 256
   */
  tileSize?: number;
  /**
   * Extra parameters added to every `GetMap` request, e.g. `{ TIME: "2024" }`.
   */
  params?: Record<string, string | number | boolean>;
}

/**
 * A WMS (Web Map Service) layer. Render inside a `GeoMap` or `GeoMapProvider`.
 */
export default function GeoMapWmsLayer(inProps: GeoMapWmsLayerProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapWmsLayerProps = useThemeProps({
    props: inProps,
    name: "ForestGeoMapWmsLayer",
  });
  /** Layer options, destructured for memoisation. */
  const {
    url,
    layers,
    styles,
    format,
    transparent,
    version,
    crs,
    uppercase,
    tileSize,
    attribution,
    minZoom,
    maxZoom,
  } = themedProps;
  /** `params` as a stable string for memoisation. */
  const params = JSON.stringify(themedProps.params ?? {});

  /** Name tiles are saved under, and the offline strategy. */
  const { name, offline } = themedProps;
  /** The Leaflet layer, recreated when its options change. */
  const layer = useMemo(() => {
    /** The new layer. */
    const created = tileLayer.wms(
      url,
      definedOptions({
        ...JSON.parse(params),
        layers,
        styles: styles ?? "",
        format: format ?? "image/png",
        transparent: transparent ?? false,
        version: version ?? "1.1.1",
        crs,
        uppercase: uppercase ?? false,
        tileSize: tileSize ?? 256,
        attribution,
        minZoom,
        maxZoom,
      })
    );
    if (offline) enableOfflineTiles(created, name, offline);
    return created;
  }, [
    url,
    layers,
    styles,
    format,
    transparent,
    version,
    crs,
    uppercase,
    tileSize,
    attribution,
    minZoom,
    maxZoom,
    params,
    name,
    offline,
  ]);

  /** How to download the layer's tiles, when offline use is enabled. */
  const offlineSource = useMemo(
    () => (offline ? tileLayerOfflineSource(layer, wmsTileUrl) : undefined),
    [layer, offline]
  );

  useGeoMapLayer(layer, "wms", themedProps, offlineSource);
  return null;
}
