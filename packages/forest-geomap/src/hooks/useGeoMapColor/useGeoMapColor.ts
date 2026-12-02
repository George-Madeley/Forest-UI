"use client";

import { useColorScheme, useTheme } from "@mui/material/styles";
import type {} from "@mui/material/themeCssVarsAugmentation";

/**
 * Palette colours accepted by GeoMap components, or any CSS colour.
 */
export type GeoMapColor =
  | "primary"
  | "secondary"
  | "error"
  | "warning"
  | "info"
  | "success"
  | (string & {});

/** Palette keys accepted as {@link GeoMapColor}. */
const paletteKeys = [
  "primary",
  "secondary",
  "error",
  "warning",
  "info",
  "success",
] as const;

/**
 * Returns the active colour scheme, following the MUI colour scheme selector
 * when CSS theme variables are enabled.
 * @returns `"light"` or `"dark"`.
 */
export function useGeoMapColorScheme(): "light" | "dark" {
  /** Active MUI theme. */
  const theme = useTheme();
  /** Colour scheme selected by the user, if CSS theme variables are enabled. */
  const { mode, systemMode } = useColorScheme();
  return (mode === "system" ? systemMode : mode) ?? theme.palette.mode;
}

/**
 * Resolves a {@link GeoMapColor} to a concrete CSS colour for the active colour
 * scheme. Leaflet writes path colours into SVG attributes, which can't read
 * CSS variables.
 * @param color - A palette key or CSS colour.
 * @returns The resolved CSS colour.
 */
export default function useGeoMapColor(color: GeoMapColor): string {
  /** Active MUI theme. */
  const theme = useTheme();
  /** Active colour scheme. */
  const scheme = useGeoMapColorScheme();
  /** Palette of the active colour scheme. */
  const palette = theme.colorSchemes?.[scheme]?.palette ?? theme.palette;
  return (paletteKeys as readonly string[]).includes(color)
    ? palette[color as (typeof paletteKeys)[number]].main
    : color;
}
