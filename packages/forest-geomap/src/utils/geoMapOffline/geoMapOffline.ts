import {
  bounds as toBounds,
  Browser,
  Coords,
  CRS,
  DoneCallback,
  point,
  TileLayer,
  TileLayerOptions,
  Util,
} from "leaflet";

import {
  GeoMapBounds,
  GeoMapOfflineSource,
  offlineTileRanges,
  rangeSize,
  span,
} from "../geoMapTiles";
import {
  GeoMapNewTile,
  getTile,
  putTiles,
  storedTileKeys,
  tileKey,
} from "../geoMapTileStore";

/**
 * Where a layer loads tiles from when it has saved copies.
 * - `"cache-first"`: use saved tiles, and the network for the rest.
 * - `"network-first"`: use the network, and saved tiles when it fails.
 */
export type GeoMapOfflineStrategy = "cache-first" | "network-first";

/** Leaflet's private tile layer members used here. */
interface TileLayerInternals {
  /** URL template of the layer. */
  _url: string;
  /** Creates a tile element. */
  createTile: (
    this: TileLayer,
    coords: Coords,
    done: DoneCallback
  ) => HTMLElement;
  /** Reports a loaded tile. */
  _tileOnLoad: (done: DoneCallback, tile: HTMLElement) => void;
  /** Reports a failed tile. */
  _tileOnError: (done: DoneCallback, tile: HTMLElement, e: unknown) => void;
}

/**
 * Makes a raster tile layer load saved tiles. Tiles are looked up by the
 * layer's `name` and their tile coordinates.
 * @param layer - The tile layer, before it is added to a map.
 * @param name - Name the layer's tiles are saved under.
 * @param strategy - Whether saved tiles or the network are tried first.
 */
export function enableOfflineTiles(
  layer: TileLayer,
  name: string,
  strategy: GeoMapOfflineStrategy
): void {
  /** Private members of the layer. */
  const internals = layer as TileLayer & TileLayerInternals;

  /** Creates a tile that is loaded from saved tiles or the network. */
  internals.createTile = function (this: TileLayer, coords: Coords, done) {
    /** The tile image. */
    const tile = document.createElement("img");
    tile.alt = "";
    tile.setAttribute("role", "presentation");
    /** Cross-origin setting of the layer. */
    const crossOrigin = this.options.crossOrigin;
    if (crossOrigin || crossOrigin === "")
      tile.crossOrigin = crossOrigin === true ? "" : crossOrigin;
    if (typeof this.options.referrerPolicy === "string")
      tile.referrerPolicy = this.options.referrerPolicy;

    /** URL of the tile on the network. */
    const networkUrl = this.getTileUrl(coords);
    /** Object URL of a saved tile being shown. */
    let objectUrl: string | null = null;
    /** Frees the saved tile's object URL. */
    const release = () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = null;
    };
    // Listeners, unlike `onload`/`onerror`, survive Leaflet aborting the tile,
    // which replaces both and loads an empty image.
    tile.addEventListener("load", release);
    tile.addEventListener("error", release);
    /** Reports a loaded tile to Leaflet. */
    const loaded = () => internals._tileOnLoad.call(this, done, tile);
    /**
     * Reports a failed tile to Leaflet.
     * @param error - The load error.
     */
    const failed = (error: unknown) =>
      internals._tileOnError.call(this, done, tile, error);
    /**
     * Whether Leaflet dropped the tile while a saved copy was being read.
     * @returns `true` if the tile should no longer be loaded.
     */
    const dropped = () =>
      tile.onload !== loaded || tile.getAttribute("src") === Util.emptyImageUrl;
    /**
     * Shows a saved tile.
     * @param data - The saved tile data.
     */
    const showSaved = (data: Blob) => {
      objectUrl = URL.createObjectURL(data);
      tile.src = objectUrl;
    };
    /** Reads the saved copy of this tile. */
    const readSaved = () => getTile(name, coords.z, coords.x, coords.y);

    tile.onload = loaded;
    if (strategy === "cache-first") {
      tile.onerror = failed;
      readSaved().then((saved) => {
        if (dropped()) return;
        if (!saved) {
          tile.src = networkUrl;
          return;
        }
        /** Falls back to the network when the saved tile can't be shown. */
        tile.onerror = () => {
          if (dropped()) return;
          tile.onerror = failed;
          tile.src = networkUrl;
        };
        showSaved(saved.data);
      });
    } else {
      /** Falls back to the saved tile when the network fails. */
      tile.onerror = (error) => {
        if (dropped()) return;
        readSaved().then((saved) => {
          if (dropped()) return;
          if (!saved) {
            failed(error);
            return;
          }
          tile.onerror = failed;
          showSaved(saved.data);
        });
      };
      tile.src = networkUrl;
    }
    return tile;
  };
}

/**
 * Reads a tile layer's tile size, which Leaflet accepts as a number or a
 * point, as Leaflet's `getTileSize` does.
 * @param options - The layer's options.
 * @returns The tile width and height in pixels; 256 by default.
 */
function tileSizeOf(options: TileLayerOptions): { x: number; y: number } {
  /** The size as given. */
  const size = options.tileSize ?? 256;
  return typeof size === "number" ? { x: size, y: size } : size;
}

/**
 * Builds the URL of a tile of an XYZ-style tile layer without needing a map,
 * as Leaflet's `getTileUrl` would for a Web Mercator map. Supports `{s}`,
 * `{x}`, `{y}`, `{-y}`, `{z}`, `{r}`, `tms`, `zoomOffset`, `zoomReverse`, and
 * custom or function options, which take precedence as in Leaflet.
 * @param layer - The tile layer.
 * @param z - Tile zoom level, before `zoomOffset` and `zoomReverse`.
 * @param x - Column.
 * @param y - Row.
 * @returns The tile URL.
 */
export function templateTileUrl(
  layer: TileLayer,
  z: number,
  x: number,
  y: number
): string {
  /** The layer's options. */
  const options = layer.options;
  /** Subdomains to rotate through. */
  const subdomains = options.subdomains ?? "";
  /** Tile size in pixels. */
  const tileSize = tileSizeOf(options).x;
  /** Tiles per side at this zoom. */
  const n = Math.round((2 ** z * 256) / tileSize);
  /** Row counted from the bottom, as TMS servers number them. */
  const invertedY = n - 1 - y;
  return Util.template((layer as TileLayer & TileLayerInternals)._url, {
    r: Browser.retina ? "@2x" : "",
    s: subdomains.length ? subdomains[Math.abs(x + y) % subdomains.length] : "",
    x,
    y: options.tms ? invertedY : y,
    "-y": invertedY,
    z:
      (options.zoomReverse ? (options.maxZoom ?? 18) - z : z) +
      (options.zoomOffset ?? 0),
    ...options,
  });
}

/**
 * Builds the `GetMap` URL of a tile of a WMS layer without needing a map. The
 * map is assumed to use Web Mercator.
 * @param layer - The WMS layer.
 * @param z - Tile zoom level.
 * @param x - Column.
 * @param y - Row.
 * @returns The tile URL.
 */
export function wmsTileUrl(
  layer: TileLayer.WMS,
  z: number,
  x: number,
  y: number
): string {
  /** The layer's options. */
  const options = layer.options;
  /** Tile size in pixels. */
  const tileSize = tileSizeOf(options);
  /** Top-left pixel of the tile. */
  const nwPoint = point(x * tileSize.x, y * tileSize.y);
  /** Bottom-right pixel of the tile. */
  const sePoint = nwPoint.add([tileSize.x, tileSize.y]);
  /** CRS of the request. */
  const crs = options.crs ?? CRS.EPSG3857;
  /** Tile bounds in the request's CRS. */
  const projected = toBounds(
    crs.project(CRS.EPSG3857.pointToLatLng(nwPoint, z)),
    crs.project(CRS.EPSG3857.pointToLatLng(sePoint, z))
  );
  /** Corners of the tile in the request's CRS. */
  const { min, max } = projected as Required<typeof projected>;
  /** WMS version as a number. */
  const version = parseFloat(String(layer.wmsParams.version));
  /** Bounding box, with axes swapped for EPSG:4326 in WMS 1.3. */
  const bbox = (
    version >= 1.3 && crs === CRS.EPSG4326
      ? [min.y, min.x, max.y, max.x]
      : [min.x, min.y, max.x, max.y]
  ).join(",");
  /** Base URL. */
  const url = templateTileUrl(layer, z, x, y);
  /** Request parameters. */
  const params = {
    ...layer.wmsParams,
    [version >= 1.3 ? "crs" : "srs"]: crs.code,
  };
  return (
    url +
    Util.getParamString(params, url, options.uppercase) +
    (options.uppercase ? "&BBOX=" : "&bbox=") +
    bbox
  );
}

/**
 * Progress of a tile download.
 */
export interface GeoMapDownloadProgress {
  /** Tiles downloaded and saved. */
  done: number;
  /** Tiles already saved and skipped. */
  skipped: number;
  /** Tiles that could not be downloaded. */
  failed: number;
  /** Tiles in the download. */
  total: number;
}

/**
 * Options of {@link downloadTiles}.
 */
export interface GeoMapDownloadOptions {
  /** Name the tiles are saved under; the layer's `name`. */
  layer: string;
  /** The layer's offline source. */
  source: GeoMapOfflineSource;
  /** Area to save. */
  bounds: GeoMapBounds;
  /** Lowest map zoom level to save. */
  minZoom: number;
  /** Highest map zoom level to save. */
  maxZoom: number;
  /**
   * Number of tiles fetched at once.
   * @default 6
   */
  concurrency?: number;
  /**
   * Whether to skip tiles that are already saved.
   * @default true
   */
  skipExisting?: boolean;
  /** Cancels the download. */
  signal?: AbortSignal;
  /** Called as tiles finish, at most every 100 ms and once at the end. */
  onProgress?: (progress: GeoMapDownloadProgress) => void;
}

/** Number of downloaded tiles saved per transaction. */
const saveBatchSize = 32;

/**
 * Downloads and saves the tiles needed to view an area offline. Tile servers
 * must allow cross-origin requests (CORS). Check the server's usage policy
 * first; many public servers, including OpenStreetMap's, forbid bulk
 * downloads.
 * @param options - What to download.
 * @returns The final progress, and whether the download was cancelled.
 */
export async function downloadTiles(
  options: GeoMapDownloadOptions
): Promise<GeoMapDownloadProgress & { cancelled: boolean }> {
  /** Download options, destructured. */
  const { layer, source, signal, onProgress } = options;
  /** Tile ranges to download. */
  const ranges = offlineTileRanges(
    source,
    options.bounds,
    options.minZoom,
    options.maxZoom
  );
  /** Running totals. */
  const progress: GeoMapDownloadProgress = {
    done: 0,
    skipped: 0,
    failed: 0,
    total: ranges.reduce((sum, range) => sum + rangeSize(range), 0),
  };
  /** When progress was last reported. */
  let reportedAt = 0;
  /** Reports progress, throttled. */
  const report = () => {
    if (Date.now() - reportedAt < 100) return;
    reportedAt = Date.now();
    onProgress?.({ ...progress });
  };

  /** Downloaded tiles waiting to be saved. */
  let pending: GeoMapNewTile[] = [];
  /**
   * Saves the pending tiles in one transaction. If it aborts, such as when
   * storage is full, they all count as failed.
   */
  const flush = async () => {
    /** The tiles to save. */
    const batch = pending;
    pending = [];
    if (!batch.length) return;
    try {
      await putTiles(batch);
      progress.done += batch.length;
    } catch {
      progress.failed += batch.length;
    }
    report();
  };

  for (const range of ranges) {
    if (signal?.aborted) break;
    /** Keys of the tiles already saved at this zoom level. */
    const existing =
      (options.skipExisting ?? true)
        ? await storedTileKeys(layer, range.z).catch(() => new Set<string>())
        : new Set<string>();

    /**
     * Yields every tile of the range.
     * @yields The tile's column and row.
     */
    function* tiles() {
      for (const x of span(range.minX, range.maxX))
        for (const y of span(range.minY, range.maxY)) yield [x, y] as const;
    }
    /** Shared queue of the range's tiles. */
    const queue = tiles();

    /** Downloads tiles from the queue until it is empty or cancelled. */
    const worker = async () => {
      for (const [x, y] of queue) {
        if (signal?.aborted) return;
        if (existing.has(tileKey(layer, range.z, x, y))) {
          progress.skipped++;
          report();
          continue;
        }
        try {
          /** URL of the tile. */
          const url = source.getTileUrl(range.z, x, y);
          /** Server response. */
          const response = await fetch(url, { signal });
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          /** Tile data. */
          const data = await response.blob();
          pending.push({ layer, z: range.z, x, y, url, data });
          if (pending.length >= saveBatchSize) await flush();
        } catch {
          if (signal?.aborted) return;
          progress.failed++;
        }
        report();
      }
    };

    await Promise.all(
      Array.from({ length: Math.max(1, options.concurrency ?? 6) }, worker)
    );
  }
  await flush();
  onProgress?.({ ...progress });
  return { ...progress, cancelled: signal?.aborted ?? false };
}

/**
 * Describes how to download a tile layer's tiles for offline use.
 * @param layer - The tile layer.
 * @param getTileUrl - Builds a tile's URL.
 * @returns The layer's offline source.
 */
export function tileLayerOfflineSource<Layer extends TileLayer>(
  layer: Layer,
  getTileUrl: (layer: Layer, z: number, x: number, y: number) => string
): GeoMapOfflineSource {
  /** The layer's options. */
  const options = layer.options;
  return {
    tileSize: tileSizeOf(options).x,
    zoomOffset: 0,
    minZoom: options.minNativeZoom ?? options.minZoom ?? 0,
    maxZoom: options.maxNativeZoom ?? options.maxZoom ?? 18,
    /**
     * Builds a tile's URL.
     * @param z - Tile zoom level.
     * @param x - Column.
     * @param y - Row.
     * @returns The URL.
     */
    getTileUrl: (z, x, y) => getTileUrl(layer, z, x, y),
  };
}
