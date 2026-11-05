"use client";

import { useColorScheme, useTheme, useThemeProps } from "@mui/material/styles";
import type { Layer } from "leaflet";
import { LabelRule, leafletLayer, PaintRule } from "protomaps-leaflet";
import { useMemo } from "react";

import useGeoMapLayer, { GeoMapLayerProps } from "../../hooks/useGeoMapLayer";
import { definedOptions } from "../../utils/geoMap";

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
  /** Active MUI theme, for its palette mode. */
  const theme = useTheme();
  /** Colour scheme selected by the user, if CSS theme variables are enabled. */
  const { mode, systemMode } = useColorScheme();
  /** Resolved light or dark mode. */
  const colorScheme =
    (mode === "system" ? systemMode : mode) ?? theme.palette.mode;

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
  /** Basemap style, following the colour scheme by default. */
  const flavor = paintRules ? undefined : (themedProps.flavor ?? colorScheme);

  /** The Leaflet layer, recreated when its options change. */
  const layer = useMemo(
    () =>
      leafletLayer(
        definedOptions({
          url,
          flavor,
          lang: lang ?? "en",
          maxDataZoom: maxDataZoom ?? 15,
          paintRules,
          labelRules,
          backgroundColor,
          attribution,
          minZoom,
          maxZoom,
        })
      ) as unknown as Layer,
    [
      url,
      flavor,
      lang,
      maxDataZoom,
      paintRules,
      labelRules,
      backgroundColor,
      attribution,
      minZoom,
      maxZoom,
    ]
  );

  useGeoMapLayer(layer, "vector", themedProps);
  return null;
}
