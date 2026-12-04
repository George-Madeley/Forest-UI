"use client";

import { useThemeProps } from "@mui/material/styles";
import { Layer } from "leaflet";
import {
  LabelRule,
  leafletLayer,
  PaintRule,
  TileCache,
  TileSource,
  View,
  Zxy,
  ZxySource,
} from "protomaps-leaflet";
import { useMemo } from "react";

import { useGeoMapColorScheme } from "../../hooks/useGeoMapColor";
import useGeoMapLayer, { GeoMapLayerProps } from "../../hooks/useGeoMapLayer";
import { definedOptions } from "../../utils/geoMap";
import type { GeoMapOfflineStrategy } from "../../utils/geoMapOffline";
import { GeoMapOfflineSource } from "../../utils/geoMapTiles";
import { getTile } from "../../utils/geoMapTileStore";

/**
 * A protomaps tile source that reads and writes saved tiles. Tiles are keyed
 * by their data tile coordinates.
 */
class CachedZxySource implements TileSource {
  /** Source for the network. */
  private network: ZxySource;

  /**
   * Creates the source.
   * @param url - Tile URL template.
   * @param layer - Name tiles are saved under.
   * @param strategy - Whether saved tiles or the network are tried first.
   */
  constructor(
    url: string,
    private layer: string,
    private strategy: GeoMapOfflineStrategy
  ) {
    this.network = new ZxySource(url, true);
  }

  /**
   * Parses a saved tile.
   * @param data - The saved tile data.
   * @param c - Data tile coordinates.
   * @param tileSize - Tile size used for parsing.
   * @returns The tile's features.
   */
  private async parse(data: Blob, c: Zxy, tileSize: number) {
    /** Object URL of the saved tile. */
    const url = URL.createObjectURL(data);
    try {
      return await new ZxySource(url, false).get(c, tileSize);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  /**
   * Loads a data tile.
   * @param c - Data tile coordinates.
   * @param tileSize - Tile size used for parsing.
   * @returns The tile's features.
   */
  async get(c: Zxy, tileSize: number) {
    if (this.strategy === "cache-first") {
      /** The saved tile. */
      const saved = await getTile(this.layer, c.z, c.x, c.y);
      if (saved) return this.parse(saved.data, c, tileSize);
      return this.network.get(c, tileSize);
    }
    try {
      return await this.network.get(c, tileSize);
    } catch (error) {
      if ((error as Error)?.name === "AbortError") throw error;
      /** The saved tile. */
      const saved = await getTile(this.layer, c.z, c.x, c.y);
      if (!saved) throw error;
      return this.parse(saved.data, c, tileSize);
    }
  }
}

/** Display to data zoom difference used by protomaps-leaflet. */
const levelDiff = 1;

/**
 * Whether a URL points at a PMTiles archive.
 * @param url - The URL.
 * @returns `true` for `.pmtiles` URLs.
 */
const isPmtiles = (url: string) =>
  new URL(url, "http://example.com").pathname.endsWith(".pmtiles");

/**
 * Substitutes tile coordinates into a vector tile URL template.
 * @param url - The URL template.
 * @param z - Zoom level.
 * @param x - Column.
 * @param y - Row.
 * @returns The tile URL.
 */
const zxyUrl = (url: string, z: number, x: number, y: number) =>
  url
    .replace("{z}", String(z))
    .replace("{x}", String(x))
    .replace("{y}", String(y));

/**
 * Built-in Protomaps basemap styles.
 */
export type GeoMapVectorFlavor =
  | "light"
  | "dark"
  | "white"
  | "grayscale"
  | "black";

/**
 * GeoMap Vector Layer Props
 */
export interface GeoMapVectorLayerProps extends GeoMapLayerProps {
  /**
   * URL of a PMTiles archive (`.pmtiles`) or a Mapbox Vector Tile URL
   * template, e.g. `https://host/{z}/{x}/{y}.mvt`. Data must use the
   * Protomaps basemap schema unless `paintRules` and `labelRules` are given.
   */
  url: string;
  /**
   * Basemap style. Defaults to `"light"` or `"dark"` to match the MUI colour
   * scheme. Ignored when `paintRules` is given.
   */
  flavor?: GeoMapVectorFlavor;
  /**
   * Language code for labels.
   * @default "en"
   */
  lang?: string;
  /**
   * Highest zoom level the data contains. Tiles are over-zoomed beyond it.
   * @default 15
   */
  maxDataZoom?: number;
  /**
   * Custom paint rules, replacing `flavor`. Memoise the array; a new array
   * recreates the layer.
   */
  paintRules?: PaintRule[];
  /**
   * Custom label rules, used with `paintRules`. Memoise the array.
   */
  labelRules?: LabelRule[];
  /**
   * Background colour used with `paintRules`.
   */
  backgroundColor?: string;
}

/**
 * A vector tile layer rendered with protomaps-leaflet. Requires the optional
 * `protomaps-leaflet` peer dependency. Render inside a `GeoMap` or
 * `GeoMapProvider`.
 */
export default function GeoMapVectorLayer(inProps: GeoMapVectorLayerProps) {
  /** Props merged with theme default props. */
  const themedProps: GeoMapVectorLayerProps = useThemeProps({
    props: inProps,
    name: "ForestGeoMapVectorLayer",
  });
  /** Active light or dark colour scheme. */
  const colorScheme = useGeoMapColorScheme();

  /** Layer options, destructured for memoisation. */
  const {
    url,
    lang,
    maxDataZoom,
    paintRules,
    labelRules,
    backgroundColor,
    attribution,
    minZoom,
    maxZoom,
  } = themedProps;
  /** Name tiles are saved under, and the offline strategy. */
  const { name, offline } = themedProps;
  /** Whether saved tiles are used; PMTiles archives can't be saved. */
  const cached = offline && !isPmtiles(url) ? offline : false;
  /** Highest zoom level of the data. */
  const dataZoom = maxDataZoom ?? 15;
  /** Basemap style, following the colour scheme by default. */
  const flavor = paintRules ? undefined : (themedProps.flavor ?? colorScheme);

  /** The Leaflet layer, recreated when its options change. */
  const layer = useMemo(() => {
    /** The new layer. */
    const created = leafletLayer(
      definedOptions({
        url,
        flavor,
        lang: lang ?? "en",
        maxDataZoom: dataZoom,
        paintRules,
        labelRules,
        backgroundColor,
        attribution,
        minZoom,
        maxZoom,
      })
    );
    if (cached) {
      // The return type has an index signature, so `views` isn't declared.
      created.views = new Map<string, View>([
        [
          "",
          new View(
            new TileCache(
              new CachedZxySource(url, name, cached),
              256 << levelDiff
            ),
            dataZoom,
            levelDiff
          ),
        ],
      ]);
    }
    // protomaps-leaflet types its layer loosely; it is a Leaflet GridLayer.
    if (!(created instanceof Layer))
      throw new Error("protomaps-leaflet didn't return a Leaflet layer");
    return created;
  }, [
    url,
    flavor,
    lang,
    dataZoom,
    name,
    cached,
    paintRules,
    labelRules,
    backgroundColor,
    attribution,
    minZoom,
    maxZoom,
  ]);

  /** How to download the layer's tiles, when offline use is enabled. */
  const offlineSource = useMemo<GeoMapOfflineSource | undefined>(
    () =>
      cached
        ? {
            tileSize: 256,
            zoomOffset: -levelDiff,
            minZoom: 0,
            maxZoom: dataZoom,
            /**
             * Builds a data tile's URL.
             * @param z - Data zoom level.
             * @param x - Column.
             * @param y - Row.
             * @returns The URL.
             */
            getTileUrl: (z, x, y) => zxyUrl(url, z, x, y),
          }
        : undefined,
    [cached, dataZoom, url]
  );

  useGeoMapLayer(layer, "vector", themedProps, offlineSource);
  return null;
}
