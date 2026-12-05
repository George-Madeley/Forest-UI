"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { GeoMapLayerEntry } from "../../contexts/geoMapContext";
import {
  downloadTiles,
  GeoMapDownloadProgress,
} from "../../utils/geoMapOffline";
import {
  countOfflineTiles,
  GeoMapBounds,
  splitBounds,
} from "../../utils/geoMapTiles";
import {
  countTiles,
  deleteLayerTiles,
  subscribeTiles,
} from "../../utils/geoMapTileStore";
import useGeoMap from "../useGeoMap";

/**
 * Options of a download started with {@link useGeoMapOffline}.
 */
export interface GeoMapOfflineDownloadOptions {
  /** Lowest map zoom level to save. */
  minZoom: number;
  /** Highest map zoom level to save. */
  maxZoom: number;
  /**
   * Area to save.
   * @default the current view
   */
  bounds?: GeoMapBounds;
  /**
   * Number of tiles fetched at once.
   * @default 6
   */
  concurrency?: number;
}

/**
 * Offline state and actions for one layer, returned by
 * {@link useGeoMapOffline}.
 */
export interface UseGeoMapOfflineResult {
  /** The layer, or `null` if it isn't registered. */
  layer: GeoMapLayerEntry | null;
  /** Whether the layer's tiles can be saved (its `offline` prop is set). */
  supported: boolean;
  /** Number of the layer's tiles saved, or `null` while loading. */
  savedCount: number | null;
  /** Progress of the current or last download. */
  progress: GeoMapDownloadProgress | null;
  /** Whether a download is running. */
  downloading: boolean;
  /**
   * Returns the current view, clamped to the Web Mercator world. Longitudes
   * are wrapped into -180 to 180, so a view across the antimeridian has its
   * west edge east of its east edge; `estimate` and `download` cover both
   * sides.
   * @returns The view bounds, or `null` before the map is ready.
   */
  viewBounds: () => GeoMapBounds | null;
  /**
   * Counts the tiles a download would fetch.
   * @param minZoom - Lowest map zoom level.
   * @param maxZoom - Highest map zoom level.
   * @param bounds - Area to save; defaults to the current view.
   * @returns The number of tiles, or 0 if the layer can't be saved.
   */
  estimate: (minZoom: number, maxZoom: number, bounds?: GeoMapBounds) => number;
  /**
   * Downloads and saves the layer's tiles for an area.
   * @returns The final progress, or `null` if the layer can't be saved.
   */
  download: (options: GeoMapOfflineDownloadOptions) => Promise<
    | (GeoMapDownloadProgress & {
        /** Whether the download was cancelled. */
        cancelled: boolean;
      })
    | null
  >;
  /** Cancels the running download. */
  cancel: () => void;
  /** Deletes the layer's saved tiles. */
  clear: () => Promise<void>;
}

/**
 * Saves layers for offline use. Works with layers whose `offline` prop is set.
 * @param layerName - Name of the layer; defaults to the active base layer.
 * @returns The layer's offline state and actions.
 */
export default function useGeoMapOffline(
  layerName?: string
): UseGeoMapOfflineResult {
  /** Shared map state. */
  const { map, layers, baseLayer } = useGeoMap();
  /** The target layer. */
  const layer = layers.find((l) => l.name === (layerName ?? baseLayer)) ?? null;
  /** Name of the target layer. */
  const name = layer?.name;
  /** The layer's offline source. */
  const source = layer?.offline;
  /** Number of saved tiles, with the layer it was counted for. */
  const [counted, setCounted] = useState<{
    name: string;
    count: number | null;
  } | null>(null);
  /** The count, if it belongs to the current layer. */
  const savedCount = name && counted?.name === name ? counted.count : null;
  /** Progress of the current or last download. */
  const [progress, setProgress] = useState<GeoMapDownloadProgress | null>(null);
  /** Whether a download is running. */
  const [downloading, setDownloading] = useState(false);
  /** Cancels the running download. */
  const controller = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!name) return;
    /** Whether the effect is still current. */
    let current = true;
    /** Re-reads the saved tile count. */
    const refresh = () =>
      countTiles(name)
        .then((count) => current && setCounted({ name, count }))
        .catch(() => current && setCounted({ name, count: null }));
    refresh();
    /** Stops listening for changes. */
    const unsubscribe = subscribeTiles(refresh);
    return () => {
      current = false;
      unsubscribe();
    };
  }, [name]);

  useEffect(() => () => controller.current?.abort(), []);

  /**
   * Returns the current view as bounds, clamped to the Web Mercator world.
   * Longitudes are wrapped into -180 to 180, so a view across the
   * antimeridian has its west edge east of its east edge.
   * @returns The view bounds, or `null` without a map.
   */
  const viewBounds = useCallback((): GeoMapBounds | null => {
    if (!map) return null;
    /** The map's view. */
    const bounds = map.getBounds();
    /** The view with wrapped longitudes, split at the antimeridian. */
    const parts = splitBounds([
      [bounds.getSouth(), bounds.getWest()],
      [bounds.getNorth(), bounds.getEast()],
    ]);
    return [
      [Math.max(bounds.getSouth(), -85.05), parts[0][0][1]],
      [Math.min(bounds.getNorth(), 85.05), parts[parts.length - 1][1][1]],
    ];
  }, [map]);

  /** Counts the tiles a download would fetch. */
  const estimate = useCallback<UseGeoMapOfflineResult["estimate"]>(
    (minZoom, maxZoom, bounds) => {
      /** Area to count. */
      const area = bounds ?? viewBounds();
      return source && area
        ? countOfflineTiles(source, area, minZoom, maxZoom)
        : 0;
    },
    [source, viewBounds]
  );

  /** Downloads and saves the layer's tiles. */
  const download = useCallback<UseGeoMapOfflineResult["download"]>(
    async (options) => {
      /** Area to save. */
      const bounds = options.bounds ?? viewBounds();
      if (!source || !name || !bounds) return null;
      controller.current?.abort();
      /** Cancels this download. */
      const abort = new AbortController();
      controller.current = abort;
      setDownloading(true);
      setProgress(null);
      // Asks the browser not to evict saved tiles when storage is low.
      await navigator.storage?.persist?.().catch(() => false);
      try {
        return await downloadTiles({
          layer: name,
          source,
          bounds,
          minZoom: options.minZoom,
          maxZoom: options.maxZoom,
          concurrency: options.concurrency,
          signal: abort.signal,
          /**
           * Reports progress, unless another download has replaced this one.
           *
           * @param next - The download's progress.
           */
          onProgress: (next) => {
            if (controller.current === abort) setProgress(next);
          },
        });
      } finally {
        if (controller.current === abort) {
          controller.current = null;
          setDownloading(false);
        }
      }
    },
    [source, name, viewBounds]
  );

  /** Cancels the running download. */
  const cancel = useCallback(() => controller.current?.abort(), []);

  /** Deletes the layer's saved tiles. */
  const clear = useCallback(async () => {
    if (name) await deleteLayerTiles(name);
  }, [name]);

  return {
    layer,
    supported: Boolean(source),
    savedCount,
    progress,
    downloading,
    viewBounds,
    estimate,
    download,
    cancel,
    clear,
  };
}
