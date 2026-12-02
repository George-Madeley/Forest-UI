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
 * Returns the range of tiles covering some bounds at one zoom level.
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
 * @returns The number of tiles.
 */
export function rangeSize(range: GeoMapTileRange): number {
  return (range.maxX - range.minX + 1) * (range.maxY - range.minY + 1);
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
 * zoom levels.
 * @param source - The layer's offline source.
 * @param bounds - The bounds to cover.
 * @param minZoom - Lowest map zoom level.
 * @param maxZoom - Highest map zoom level.
 * @returns One range per tile zoom level.
 */
export function offlineTileRanges(
  source: GeoMapOfflineSource,
  bounds: GeoMapBounds,
  minZoom: number,
  maxZoom: number
): GeoMapTileRange[] {
  /** Tile zoom levels needed. */
  const zooms = new Set(
    span(minZoom, maxZoom).map((z) =>
      Math.max(source.minZoom, Math.min(source.maxZoom, z + source.zoomOffset))
    )
  );
  return [...zooms]
    .sort((a, b) => a - b)
    .map((z) => tilesInBounds(bounds, z, source.tileSize));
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
