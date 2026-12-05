"use client";

import { useThemeProps } from "@mui/material/styles";
import { tileLayer } from "leaflet";
import { useMemo } from "react";

import useGeoMapLayer, { GeoMapLayerProps } from "../../hooks/useGeoMapLayer";
import { definedOptions } from "../../utils/geoMap";
import {
  enableOfflineTiles,
  templateTileUrl,
  tileLayerOfflineSource,
} from "../../utils/geoMapOffline";

/**
 * GeoMap Raster Layer Props
 */
export interface GeoMapRasterLayerProps extends GeoMapLayerProps {
  /**
   * XYZ tile URL template, e.g.
   * `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. Supports `{s}`, `{z}`,
   * `{x}`, `{y}`, and `{r}`.
   */
  url: string;
  /**
   * Subdomains substituted for `{s}` in `url`.
   * @default "abc"
   */
  subdomains?: string | string[];
  /**
   * Highest zoom level the server provides tiles for. Tiles are upscaled
   * beyond it.
   */
  maxNativeZoom?: number;
  /**
   * Tile size in pixels.
   * @default 256
   */
  tileSize?: number;
  /**
   * Whether the server uses TMS tile numbering, where `y` counts from the
   * south.
   * @default false
   */
  tms?: boolean;
}

/**
 * Reads `subdomains` back from its memoisation key. A list is passed to
 * Leaflet as a list, even with one item; a comma-separated string is split.
 * @param key - `subdomains` as JSON.
 * @returns The subdomains for Leaflet.
 */
function parseSubdomains(key: string): string | string[] {
  /** The subdomains as given. */
  const value: string | string[] = JSON.parse(key);
  return typeof value === "string" && value.includes(",")
    ? value.split(",")
    : value;
}

/**
 * An XYZ raster tile layer, such as OpenStreetMap. Render inside a `GeoMap` or
 * `GeoMapProvider`.
 */
export default function GeoMapRasterLayer(inProps: GeoMapRasterLayerProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapRasterLayerProps = useThemeProps({
    props: inProps,
    name: "ForestGeoMapRasterLayer",
  });
  /** Layer options, destructured for memoisation. */
  const { url, attribution, minZoom, maxZoom, maxNativeZoom, tileSize, tms } =
    themedProps;
  /** `subdomains` as a stable string for memoisation; a list stays a list. */
  const subdomains = JSON.stringify(themedProps.subdomains ?? "abc");

  /** Name tiles are saved under, and the offline strategy. */
  const { name, offline } = themedProps;
  /** The Leaflet layer, recreated when its options change. */
  const layer = useMemo(() => {
    /** The new layer. */
    const created = tileLayer(
      url,
      definedOptions({
        attribution,
        minZoom,
        maxZoom,
        maxNativeZoom,
        tileSize,
        tms,
        subdomains: parseSubdomains(subdomains),
      })
    );
    if (offline) enableOfflineTiles(created, name, offline);
    return created;
  }, [
    url,
    attribution,
    minZoom,
    maxZoom,
    maxNativeZoom,
    tileSize,
    tms,
    subdomains,
    name,
    offline,
  ]);

  /** How to download the layer's tiles, when offline use is enabled. */
  const offlineSource = useMemo(
    () =>
      offline ? tileLayerOfflineSource(layer, templateTileUrl) : undefined,
    [layer, offline]
  );

  useGeoMapLayer(layer, "raster", themedProps, offlineSource);
  return null;
}
