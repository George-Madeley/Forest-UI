import {
  Coords,
  CRS,
  DoneCallback,
  Map as LeafletMap,
  point,
  TileLayer,
  tileLayer,
  TileLayerOptions,
  Util,
  WMSOptions,
} from "leaflet";
import { afterEach, describe, expect, it, vi } from "vitest";

import { GeoMapOfflineSource } from "../geoMapTiles";
import { clearTiles, countTiles, getTile, putTile } from "../geoMapTileStore";
import {
  downloadTiles,
  enableOfflineTiles,
  GeoMapOfflineStrategy,
  templateTileUrl,
  tileLayerOfflineSource,
  wmsTileUrl,
} from "./geoMapOffline";

/** Maps created by a test, removed after it. */
const maps: LeafletMap[] = [];

afterEach(async () => {
  maps.splice(0).forEach((map) => map.remove());
  await clearTiles();
});

/**
 * Adds a layer to a new map at a zoom level, so Leaflet can build its URLs.
 *
 * @param layer - The layer.
 * @param zoom - Map zoom level.
 * @param center - Map centre; Leaflet loads the tile under it.
 * @returns The layer.
 */
function addToMap<Layer extends TileLayer>(
  layer: Layer,
  zoom: number,
  center: [number, number] = [0, 0]
) {
  /** The map. */
  const map = new LeafletMap(document.createElement("div")).setView(
    center,
    zoom
  );
  maps.push(map);
  layer.addTo(map);
  return layer;
}

/**
 * Creates tile coordinates.
 *
 * @param x - Column.
 * @param y - Row.
 * @param z - Zoom level.
 * @returns The coordinates.
 */
function coords(x: number, y: number, z: number): Coords {
  return Object.assign(point(x, y), { z });
}

/**
 * Returns an API key, as a function option of a tile layer.
 *
 * @returns The key.
 */
function apiKey() {
  return "abc";
}

/** Tile layer that lets the tests create tiles. */
class TestTileLayer extends TileLayer {
  /**
   * Creates a tile, as Leaflet does when the tile comes into view.
   *
   * @param tileCoords - The tile's coordinates.
   * @param done - Called once the tile has loaded or failed.
   * @returns The tile element.
   */
  create(tileCoords: Coords, done: DoneCallback) {
    return this.createTile(tileCoords, done);
  }
}

describe("templateTileUrl", () => {
  it.each<[string, string, TileLayerOptions]>([
    ["a plain template", "https://t/{z}/{x}/{y}.png", {}],
    [
      "subdomains",
      "https://{s}.t/{z}/{x}/{y}.png",
      { subdomains: ["a", "b", "c"] },
    ],
    ["a TMS row", "https://t/{z}/{x}/{y}.png", { tms: true }],
    ["an inverted row", "https://t/{z}/{x}/{-y}.png", {}],
    ["a zoom offset", "https://t/{z}/{x}/{y}.png", { zoomOffset: -1 }],
    ["a reversed zoom", "https://t/{z}/{x}/{y}.png", { zoomReverse: true }],
    [
      "512-pixel tiles",
      "https://t/{z}/{x}/{y}{r}.png",
      { tileSize: 512, tms: true },
    ],
    [
      "512-pixel tiles given as a point",
      "https://t/{z}/{x}/{y}.png",
      { tileSize: point(512, 512), tms: true },
    ],
    [
      "custom options",
      "https://t/{style}/{z}/{x}/{y}.png?key={key}",
      { style: "dark", key: apiKey } as TileLayerOptions,
    ],
  ])("builds the same URL as Leaflet for %s", (_name, url, options) => {
    /** The layer, on a map at zoom 3. */
    const layer = addToMap(tileLayer(url, options), 3);

    for (const [x, y] of [
      [0, 0],
      [2, 5],
      [7, 1],
    ])
      expect(templateTileUrl(layer, 3, x, y)).toBe(
        layer.getTileUrl(coords(x, y, 3))
      );
  });

  it("builds a URL without a map", () => {
    expect(
      templateTileUrl(
        tileLayer("https://{s}.t/{z}/{x}/{y}.png", { subdomains: "ab" }),
        12,
        2047,
        1362
      )
    ).toBe("https://b.t/12/2047/1362.png");
  });
});

describe("wmsTileUrl", () => {
  it.each<[string, WMSOptions]>([
    ["WMS 1.1.1 in Web Mercator", { layers: "roads" }],
    [
      "WMS 1.3.0 in EPSG:4326, with its axes swapped",
      { layers: "roads", version: "1.3.0", crs: CRS.EPSG4326 },
    ],
    [
      "upper-case parameters and 512-pixel tiles",
      { layers: "roads", uppercase: true, tileSize: 512 },
    ],
    [
      "512-pixel tiles given as a point",
      { layers: "roads", tileSize: point(512, 512) },
    ],
  ])("builds the same URL as Leaflet for %s", (_name, options) => {
    /** The layer, on a map at zoom 4. */
    const layer = addToMap(
      tileLayer.wms("https://wms.example/service", options),
      4
    );

    expect(wmsTileUrl(layer, 4, 3, 5)).toBe(layer.getTileUrl(coords(3, 5, 4)));
  });

  it("builds a URL without a map", () => {
    /** The URL of the north-west quarter of the world. */
    const url = new URL(
      wmsTileUrl(
        tileLayer.wms("https://wms.example/service", { layers: "roads" }),
        1,
        0,
        0
      )
    );

    expect(url.searchParams.get("layers")).toBe("roads");
    expect(url.searchParams.get("srs")).toBe("EPSG:3857");
    expect(
      url.searchParams
        .get("bbox")
        ?.split(",")
        .map((value) => Math.round(Number(value)))
    ).toEqual([-20037508, 0, 0, 20037508]);
  });
});

describe("tileLayerOfflineSource", () => {
  it("describes the layer's grid and zoom levels", () => {
    /** The layer. */
    const layer = tileLayer("https://t/{z}/{x}/{y}.png", {
      tileSize: 512,
      minZoom: 2,
      maxZoom: 20,
    });

    expect(tileLayerOfflineSource(layer, templateTileUrl)).toMatchObject({
      tileSize: 512,
      zoomOffset: 0,
      minZoom: 2,
      maxZoom: 20,
    });
  });

  it("reads a tile size given as a point", () => {
    expect(
      tileLayerOfflineSource(
        tileLayer("https://t/{z}/{x}/{y}.png", { tileSize: point(512, 512) }),
        templateTileUrl
      ).tileSize
    ).toBe(512);
  });

  it("prefers the layer's native zoom levels", () => {
    /** The layer. */
    const layer = tileLayer("https://t/{z}/{x}/{y}.png", {
      minZoom: 0,
      maxZoom: 22,
      minNativeZoom: 3,
      maxNativeZoom: 17,
    });

    expect(tileLayerOfflineSource(layer, templateTileUrl)).toMatchObject({
      minZoom: 3,
      maxZoom: 17,
    });
  });

  it("builds tile URLs with the given function", () => {
    /** The layer. */
    const layer = tileLayer("https://t/{z}/{x}/{y}.png");
    /** URL builder. */
    const getTileUrl = vi.fn(() => "https://t/tile.png");

    expect(tileLayerOfflineSource(layer, getTileUrl).getTileUrl(4, 5, 6)).toBe(
      "https://t/tile.png"
    );
    expect(getTileUrl).toHaveBeenCalledWith(layer, 4, 5, 6);
  });
});

describe("downloadTiles", () => {
  /** A source with 256-pixel tiles from zoom 0 to 18. */
  const source: GeoMapOfflineSource = {
    tileSize: 256,
    zoomOffset: 0,
    minZoom: 0,
    maxZoom: 18,
    /**
     * Builds a tile URL.
     *
     * @param z - Zoom level.
     * @param x - Column.
     * @param y - Row.
     * @returns The URL.
     */
    getTileUrl: (z, x, y) => `https://t/${z}/${x}/${y}.png`,
  };

  /** Bounds covering 2 tiles at zoom 2 and 2 at zoom 3. */
  const london = [
    [51.28, -0.51],
    [51.69, 0.33],
  ] satisfies [[number, number], [number, number]];

  /**
   * Answers every request with a small image.
   *
   * @returns The fetch spy.
   */
  const serveTiles = () =>
    vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async () => new Response("png"));

  it("downloads and saves every tile", async () => {
    /** The fetch spy. */
    const fetch = serveTiles();

    /** The result. */
    const result = await downloadTiles({
      layer: "osm",
      source,
      bounds: london,
      minZoom: 2,
      maxZoom: 3,
    });

    expect(result).toEqual({
      done: 4,
      skipped: 0,
      failed: 0,
      total: 4,
      cancelled: false,
    });
    expect(fetch.mock.calls.map(([url]) => url).toSorted()).toEqual([
      "https://t/2/1/1.png",
      "https://t/2/2/1.png",
      "https://t/3/3/2.png",
      "https://t/3/4/2.png",
    ]);
    expect(await countTiles("osm")).toBe(4);
    expect(await getTile("osm", 3, 4, 2)).toMatchObject({
      url: "https://t/3/4/2.png",
    });
  });

  it("skips saved tiles unless told not to", async () => {
    /** The fetch spy. */
    const fetch = serveTiles();
    await putTile({
      layer: "osm",
      z: 2,
      x: 1,
      y: 1,
      url: "https://t/2/1/1.png",
      data: new Blob(["png"]),
    });

    expect(
      await downloadTiles({
        layer: "osm",
        source,
        bounds: london,
        minZoom: 2,
        maxZoom: 2,
      })
    ).toMatchObject({ done: 1, skipped: 1, total: 2 });
    expect(fetch).toHaveBeenCalledOnce();

    expect(
      await downloadTiles({
        layer: "osm",
        source,
        bounds: london,
        minZoom: 2,
        maxZoom: 2,
        skipExisting: false,
      })
    ).toMatchObject({ done: 2, skipped: 0 });
  });

  it("counts tiles the server refuses or the network loses as failed", async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response("", { status: 404 }))
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockImplementation(async () => new Response("png"));

    expect(
      await downloadTiles({
        layer: "osm",
        source,
        bounds: london,
        minZoom: 2,
        maxZoom: 3,
        concurrency: 1,
      })
    ).toMatchObject({ done: 2, failed: 2, total: 4 });
    expect(await countTiles()).toBe(2);
  });

  it("counts tiles as failed when they can't be saved", async () => {
    serveTiles();
    vi.spyOn(IDBObjectStore.prototype, "put").mockImplementation(() => {
      throw new DOMException("Storage is full", "QuotaExceededError");
    });

    expect(
      await downloadTiles({
        layer: "osm",
        source,
        bounds: london,
        minZoom: 2,
        maxZoom: 3,
      })
    ).toMatchObject({ done: 0, failed: 4 });
  });

  it("stops when cancelled, keeping the tiles already downloaded", async () => {
    /** Cancels the download. */
    const controller = new AbortController();
    /** The fetch spy, which cancels during the second request. */
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async (_url, init) => {
        if (fetch.mock.calls.length === 2) {
          controller.abort();
          init?.signal?.throwIfAborted();
        }
        return new Response("png");
      });

    /** The result. */
    const result = await downloadTiles({
      layer: "osm",
      source,
      bounds: london,
      minZoom: 2,
      maxZoom: 3,
      concurrency: 1,
      signal: controller.signal,
    });

    expect(result).toEqual({
      done: 1,
      skipped: 0,
      failed: 0,
      total: 4,
      cancelled: true,
    });
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(fetch.mock.calls[0][1]).toEqual({ signal: controller.signal });
    expect(await countTiles()).toBe(1);
  });

  it("fetches nothing when cancelled before it starts", async () => {
    /** The fetch spy. */
    const fetch = serveTiles();

    expect(
      await downloadTiles({
        layer: "osm",
        source,
        bounds: london,
        minZoom: 2,
        maxZoom: 3,
        signal: AbortSignal.abort(),
      })
    ).toMatchObject({ done: 0, cancelled: true });
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each([
    [undefined, 6],
    [2, 2],
    [0, 1],
  ])(
    "with a concurrency of %s fetches up to %i tiles at once",
    async (concurrency, expected) => {
      /** Requests in flight. */
      let active = 0;
      /** Most requests in flight at once. */
      let most = 0;
      vi.spyOn(globalThis, "fetch").mockImplementation(async () => {
        active++;
        most = Math.max(most, active);
        await new Promise((resolve) => setTimeout(resolve, 1));
        active--;
        return new Response("png");
      });

      await downloadTiles({
        layer: "osm",
        source,
        bounds: [
          [-60, -120],
          [60, 120],
        ],
        minZoom: 3,
        maxZoom: 3,
        concurrency,
      });

      expect(most).toBe(expected);
    }
  );

  it("reports progress at most every 100 ms, and once at the end", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-04T10:00:00Z"));
    vi.spyOn(globalThis, "fetch").mockImplementation(async (url) => {
      if (String(url).startsWith("https://t/3/"))
        vi.setSystemTime(Date.now() + 100);
      return new Response("png");
    });
    /** Progress callback. */
    const onProgress = vi.fn();

    await downloadTiles({
      layer: "osm",
      source,
      bounds: london,
      minZoom: 2,
      maxZoom: 3,
      concurrency: 1,
      onProgress,
    });
    vi.useRealTimers();

    expect(onProgress.mock.calls.map(([progress]) => progress)).toEqual([
      { done: 0, skipped: 0, failed: 0, total: 4 },
      { done: 0, skipped: 0, failed: 0, total: 4 },
      { done: 0, skipped: 0, failed: 0, total: 4 },
      { done: 4, skipped: 0, failed: 0, total: 4 },
    ]);
  });
});

describe("enableOfflineTiles", () => {
  /**
   * Creates a tile of an offline layer at zoom 2.
   *
   * @param strategy - Where tiles are loaded from first.
   * @param options - Layer options.
   * @returns The tile image and Leaflet's done callback.
   */
  function createTile(
    strategy: GeoMapOfflineStrategy,
    options: TileLayerOptions = {}
  ) {
    /** The layer. */
    const layer = new TestTileLayer("https://t/{z}/{x}/{y}.png", options);
    enableOfflineTiles(layer, "osm", strategy);
    // Centred on tile 0/0, so Leaflet doesn't load the tile under test itself.
    addToMap(layer, 2, [80, -170]);
    /** Leaflet's done callback. */
    const done = vi.fn();
    /** The tile image. */
    const tile = layer.create(coords(1, 1, 2), done);
    if (!(tile instanceof HTMLImageElement)) throw new Error("Not an image");
    return { tile, done };
  }

  /** Saves the tile at zoom 2, column 1, row 1. */
  const saveTile = () =>
    putTile({
      layer: "osm",
      z: 2,
      x: 1,
      y: 1,
      url: "https://t/2/1/1.png",
      data: new Blob(["png"]),
    });

  /**
   * Fires an image event.
   *
   * @param tile - The image.
   * @param type - The event.
   */
  const fire = (tile: HTMLImageElement, type: "load" | "error") =>
    tile.dispatchEvent(new Event(type));

  /**
   * Lets pending tile store reads finish.
   *
   * @returns Resolves after the reads.
   */
  const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

  it("creates a decorative image with the layer's cross-origin and referrer settings", () => {
    /** The tile. */
    const { tile } = createTile("cache-first", {
      crossOrigin: true,
      referrerPolicy: "no-referrer",
    });

    expect(tile).toHaveAttribute("alt", "");
    expect(tile).toHaveAttribute("role", "presentation");
    expect(tile).toHaveAttribute("crossorigin", "");
    expect(tile.referrerPolicy).toBe("no-referrer");
  });

  describe("cache-first", () => {
    it("shows the saved tile and frees it once loaded", async () => {
      await saveTile();
      vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:saved");
      /** Frees object URLs. */
      const revoke = vi.spyOn(URL, "revokeObjectURL").mockReturnValue();
      /** The tile. */
      const { tile, done } = createTile("cache-first");

      await vi.waitFor(() => expect(tile.src).toBe("blob:saved"));
      fire(tile, "load");

      expect(done).toHaveBeenCalledWith(null, tile);
      expect(revoke).toHaveBeenCalledWith("blob:saved");
    });

    it("loads the tile from the network when it isn't saved", async () => {
      /** The tile. */
      const { tile, done } = createTile("cache-first");

      await vi.waitFor(() => expect(tile.src).toBe("https://t/2/1/1.png"));
      fire(tile, "load");

      expect(done).toHaveBeenCalledWith(null, tile);
    });

    it("falls back to the network when the saved tile can't be shown", async () => {
      await saveTile();
      vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:saved");
      vi.spyOn(URL, "revokeObjectURL").mockReturnValue();
      /** The tile. */
      const { tile, done } = createTile("cache-first");
      await vi.waitFor(() => expect(tile.src).toBe("blob:saved"));

      fire(tile, "error");
      expect(tile.src).toBe("https://t/2/1/1.png");
      expect(done).not.toHaveBeenCalled();

      fire(tile, "error");
      expect(done).toHaveBeenCalledWith(expect.any(Event), tile);
    });

    it("leaves a tile alone once Leaflet has dropped it", async () => {
      await saveTile();
      /** Creates object URLs. */
      const createObjectURL = vi.spyOn(URL, "createObjectURL");
      /** The tile. */
      const { tile } = createTile("cache-first");

      tile.onload = Util.falseFn;
      tile.src = Util.emptyImageUrl;
      await settle();

      expect(tile.src).toBe(Util.emptyImageUrl);
      expect(createObjectURL).not.toHaveBeenCalled();
    });
  });

  describe("network-first", () => {
    it("loads the tile from the network", () => {
      /** The tile. */
      const { tile, done } = createTile("network-first");

      expect(tile.src).toBe("https://t/2/1/1.png");
      fire(tile, "load");
      expect(done).toHaveBeenCalledWith(null, tile);
    });

    it("shows the saved tile when the network fails", async () => {
      await saveTile();
      vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:saved");
      vi.spyOn(URL, "revokeObjectURL").mockReturnValue();
      /** The tile. */
      const { tile, done } = createTile("network-first");

      fire(tile, "error");
      await vi.waitFor(() => expect(tile.src).toBe("blob:saved"));
      fire(tile, "load");

      expect(done).toHaveBeenCalledWith(null, tile);
    });

    it("reports the error when the network fails and the tile isn't saved", async () => {
      /** The tile. */
      const { tile, done } = createTile("network-first");

      fire(tile, "error");

      await vi.waitFor(() =>
        expect(done).toHaveBeenCalledWith(expect.any(Event), tile)
      );
    });

    it("leaves a tile alone once Leaflet has dropped it", async () => {
      await saveTile();
      /** Creates object URLs. */
      const createObjectURL = vi.spyOn(URL, "createObjectURL");
      /** The tile. */
      const { tile, done } = createTile("network-first");
      /** The handler that reads the saved copy. */
      const onerror = tile.onerror;

      tile.onload = Util.falseFn;
      tile.src = Util.emptyImageUrl;
      onerror?.call(tile, new Event("error"));
      await settle();

      expect(createObjectURL).not.toHaveBeenCalled();
      expect(done).not.toHaveBeenCalled();
    });
  });
});
