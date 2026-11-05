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
 * GeoMap WMTS Layer Props
 */
export interface GeoMapWmtsLayerProps extends GeoMapLayerProps {
  /**
   * For `"KVP"`, the service endpoint, e.g. `https://host/wmts`. For `"REST"`,
   * the `ResourceURL` template from the capabilities document, using
   * `{Layer}`, `{Style}`, `{TileMatrixSet}`, `{TileMatrix}`, `{TileRow}`, and
   * `{TileCol}`, plus any keys of `params`.
   */
  url: string;
  /**
   * Identifier of the WMTS layer.
   */
  layer: string;
  /**
   * Identifier of the tile matrix set. It must use the Web Mercator
   * (EPSG:3857) grid of the map, e.g. `"GoogleMapsCompatible"`.
   */
  tileMatrixSet: string;
  /**
   * Identifier of the style.
   * @default "default"
   */
  style?: string;
  /**
   * Image format to request. Only used by `"KVP"`.
   * @default "image/png"
   */
  format?: string;
  /**
   * How tiles are requested.
   * @default "KVP"
   */
  requestEncoding?: "KVP" | "REST";
  /**
   * Maps a zoom level to its tile matrix identifier, for sets whose
   * identifiers are not plain zoom numbers, e.g. `(z) => \`EPSG:3857:${z}\``.
   * Memoise the function; a new function recreates the layer.
   * @default String
   */
  tileMatrix?: (zoom: number) => string;
  /**
   * For `"KVP"`, extra query parameters such as `{ TIME: "2024-01-01" }`. For
   * `"REST"`, extra template values.
   */
  params?: Record<string, string>;
  /**
   * Tile size in pixels.
   * @default 256
   */
  tileSize?: number;
  /**
   * Highest zoom level the tile matrix set provides. Tiles are upscaled
   * beyond it.
   */
  maxNativeZoom?: number;
}

/**
 * A WMTS (Web Map Tile Service) layer. Render inside a `GeoMap` or
 * `GeoMapProvider`.
 */
export default function GeoMapWmtsLayer(inProps: GeoMapWmtsLayerProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapWmtsLayerProps = useThemeProps({
    props: inProps,
    name: "ForestGeoMapWmtsLayer",
  });
  /** Layer options, destructured for memoisation. */
  const {
    url,
    layer: layerId,
    tileMatrixSet,
    style,
    format,
    requestEncoding,
    tileSize,
    maxNativeZoom,
    attribution,
    minZoom,
    maxZoom,
  } = themedProps;
  /** `params` as a stable string for memoisation. */
  const params = JSON.stringify(themedProps.params ?? {});
  /** Zoom-to-identifier mapping. */
  const { tileMatrix } = themedProps;

  /** Name tiles are saved under, and the offline strategy. */
  const { name, offline } = themedProps;
  /** The Leaflet layer, recreated when its options change. */
  const layer = useMemo(() => {
    /** Extra parameters. */
    const extra: Record<string, string> = JSON.parse(params);
    /**
     * Resolves the tile matrix identifier for a tile.
     * @param data - Leaflet's template data for the tile.
     * @param data.z - Zoom level of the tile.
     * @returns The tile matrix identifier.
     */
    const TileMatrix = (data: { z: number }) => (tileMatrix ?? String)(data.z);

    if ((requestEncoding ?? "KVP") === "KVP") {
      /** Fixed `GetTile` query parameters. */
      const query = new URLSearchParams({
        SERVICE: "WMTS",
        REQUEST: "GetTile",
        VERSION: "1.0.0",
        LAYER: layerId,
        STYLE: style ?? "default",
        TILEMATRIXSET: tileMatrixSet,
        FORMAT: format ?? "image/png",
        ...extra,
      });
      /** `GetTile` URL template with per-tile placeholders. */
      const template = `${url}${url.includes("?") ? "&" : "?"}${query}&TILEMATRIX={TileMatrix}&TILEROW={y}&TILECOL={x}`;
      /** The new layer. */
      const created = tileLayer(
        template,
        definedOptions({
          attribution,
          minZoom,
          maxZoom,
          maxNativeZoom,
          tileSize,
          TileMatrix,
        } as object)
      );
      if (offline) enableOfflineTiles(created, name, offline);
      return created;
    }

    /** The new layer. */
    const created = tileLayer(
      url.replaceAll("{TileRow}", "{y}").replaceAll("{TileCol}", "{x}"),
      definedOptions({
        ...extra,
        attribution,
        minZoom,
        maxZoom,
        maxNativeZoom,
        tileSize,
        Layer: layerId,
        Style: style ?? "default",
        TileMatrixSet: tileMatrixSet,
        TileMatrix,
      } as object)
    );
    if (offline) enableOfflineTiles(created, name, offline);
    return created;
  }, [
    url,
    layerId,
    tileMatrixSet,
    style,
    format,
    requestEncoding,
    tileSize,
    maxNativeZoom,
    attribution,
    minZoom,
    maxZoom,
    params,
    tileMatrix,
    name,
    offline,
  ]);

  /** How to download the layer's tiles, when offline use is enabled. */
  const offlineSource = useMemo(
    () =>
      offline ? tileLayerOfflineSource(layer, templateTileUrl) : undefined,
    [layer, offline]
  );

  useGeoMapLayer(layer, "wmts", themedProps, offlineSource);
  return null;
}
