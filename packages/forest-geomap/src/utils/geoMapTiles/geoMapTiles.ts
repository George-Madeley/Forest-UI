import { GeoMapPosition } from "../geoMap";

/**
 * Bounds as south-west and north-east corners.
 */
export type GeoMapBounds = [
  southWest: GeoMapPosition,
  northEast: GeoMapPosition,
];

/**
 * An inclusive range of tile indices at one zoom level.
 */
export interface GeoMapTileRange {
  /** Zoom level. */
  z: number;
  /** Lowest column. */
  minX: number;
  /** Highest column. */
  maxX: number;
  /** Lowest row (northernmost). */
  minY: number;
  /** Highest row (southernmost). */
  maxY: number;
}

/**
 * Returns the integers from `from` to `to`, inclusive.
 * @param from - First integer.
 * @param to - Last integer.
 * @returns The integers in order.
 */
export function span(from: number, to: number): number[] {
  return Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);
}

/** Latitude limit of the Web Mercator projection. */
const maxLatitude = 85.0511287798;

/**
 * Returns the tile containing a position, in Web Mercator.
 * @param position - The position.
 * @param z - Zoom level.
 * @param tileSize - Tile size in pixels; tiles larger than 256 cover more of
 * the world each.
 * @returns The tile's column and row.
 */
export function latLngToTile(
  position: GeoMapPosition,
  z: number,
  tileSize = 256
): { x: number; y: number } {
  /** Tiles per side at this zoom. */
  const n = Math.max(1, Math.round((2 ** z * 256) / tileSize));
  /** Latitude clamped to the projection. */
  const lat = Math.max(-maxLatitude, Math.min(maxLatitude, position[0]));
  /** Latitude in radians. */
  const latRad = (lat * Math.PI) / 180;
  /** Column, before clamping. */
  const x = Math.floor(((position[1] + 180) / 360) * n);
  /** Row, before clamping. */
  const y = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
  );
  return {
    x: Math.max(0, Math.min(n - 1, x)),
    y: Math.max(0, Math.min(n - 1, y)),
  };
}

/**
 * Wraps a longitude into -180 to 180, leaving ones already in range as they
 * are.
 * @param lng - The longitude.
 * @returns The wrapped longitude.
 */
const wrapLng = (lng: number) =>
  lng < -180 || lng > 180 ? ((((lng + 180) % 360) + 360) % 360) - 180 : lng;

/**
 * Splits bounds at the antimeridian. Longitudes outside -180 to 180 are
 * wrapped first, and bounds whose west edge is then east of their east edge
 * cross the antimeridian, so they become two bounds, one on each side.
 * Bounds 360° wide or wider cover the whole world.
 * @param bounds - The bounds to split.
 * @returns One or two bounds, none crossing the antimeridian.
 */
export function splitBounds(bounds: GeoMapBounds): GeoMapBounds[] {
  /** Edges of the bounds. */
  const [[south, west], [north, east]] = bounds;
  if (east - west >= 360) {
    return [
      [
        [south, -180],
        [north, 180],
      ],
    ];
  }
  /** West edge in -180 to 180. */
  const wrappedWest = wrapLng(west);
  /** East edge in -180 to 180. */
  const wrappedEast = wrapLng(east);
  if (wrappedWest <= wrappedEast) {
    return [
      [
        [south, wrappedWest],
        [north, wrappedEast],
      ],
    ];
  }
  return [
    [
      [south, wrappedWest],
      [north, 180],
    ],
    [
      [south, -180],
      [north, wrappedEast],
    ],
  ];
}

/**
 * Returns the range of tiles covering some bounds at one zoom level. The
 * bounds must not cross the antimeridian; use {@link splitBounds} first if
 * they might, or {@link offlineTileRanges}, which does.
 * @param bounds - The bounds to cover.
 * @param z - Zoom level.
 * @param tileSize - Tile size in pixels.
 * @returns The tile range.
 */
export function tilesInBounds(
  bounds: GeoMapBounds,
  z: number,
  tileSize = 256
): GeoMapTileRange {
  /** Edges of the bounds. */
  const [[south, west], [north, east]] = bounds;
  /** North-west tile. */
  const nw = latLngToTile([north, west], z, tileSize);
  /** South-east tile. */
  const se = latLngToTile([south, east], z, tileSize);
  return { z, minX: nw.x, maxX: se.x, minY: nw.y, maxY: se.y };
}

/**
 * Returns the number of tiles in a range.
 * @param range - The tile range.
 * @returns The number of tiles; 0 for an inverted range.
 */
export function rangeSize(range: GeoMapTileRange): number {
  return (
    Math.max(0, range.maxX - range.minX + 1) *
    Math.max(0, range.maxY - range.minY + 1)
  );
}

/**
 * How a layer's tiles can be downloaded for offline use. Provided by layer
 * components whose `offline` prop is set.
 */
export interface GeoMapOfflineSource {
  /** Tile size of the layer's grid in pixels. */
  tileSize: number;
  /** Offset from a map zoom level to the layer's tile zoom level. */
  zoomOffset: number;
  /** Lowest tile zoom level the layer provides. */
  minZoom: number;
  /** Highest tile zoom level the layer provides; higher map zooms reuse it. */
  maxZoom: number;
  /**
   * Returns the URL of a tile.
   * @param z - Tile zoom level.
   * @param x - Column.
   * @param y - Row.
   */
  getTileUrl: (z: number, x: number, y: number) => string;
}

/**
 * Returns the tile ranges needed to view some bounds offline between two map
 * zoom levels. Bounds that cross the antimeridian, or reach beyond ±180, are
 * split with {@link splitBounds}, so they cover the tiles on both sides.
 * Fractional map zooms, as with `zoomSnap` below 1, are widened to whole
 * zoom levels: `minZoom` is rounded down and `maxZoom` up.
 * @param source - The layer's offline source.
 * @param bounds - The bounds to cover.
 * @param minZoom - Lowest map zoom level.
 * @param maxZoom - Highest map zoom level.
 * @returns One range per tile zoom level, or two where the bounds cross the
 * antimeridian.
 */
export function offlineTileRanges(
  source: GeoMapOfflineSource,
  bounds: GeoMapBounds,
  minZoom: number,
  maxZoom: number
): GeoMapTileRange[] {
  /** Tile zoom levels needed. */
  const zooms = new Set(
    span(Math.floor(minZoom), Math.ceil(maxZoom)).map((z) =>
      Math.max(source.minZoom, Math.min(source.maxZoom, z + source.zoomOffset))
    )
  );
  /** The bounds, split at the antimeridian. */
  const parts = splitBounds(bounds);
  return [...zooms]
    .sort((a, b) => a - b)
    .flatMap((z) =>
      parts.map((part) => tilesInBounds(part, z, source.tileSize))
    );
}

/**
 * Counts the tiles needed to view some bounds offline between two map zoom
 * levels.
 * @param source - The layer's offline source.
 * @param bounds - The bounds to cover.
 * @param minZoom - Lowest map zoom level.
 * @param maxZoom - Highest map zoom level.
 * @returns The number of tiles.
 */
export function countOfflineTiles(
  source: GeoMapOfflineSource,
  bounds: GeoMapBounds,
  minZoom: number,
  maxZoom: number
): number {
  return offlineTileRanges(source, bounds, minZoom, maxZoom).reduce(
    (total, range) => total + rangeSize(range),
    0
  );
}
