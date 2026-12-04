import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  clearTiles,
  countTiles,
  deleteLayerTiles,
  estimateStorage,
  GeoMapNewTile,
  getTile,
  hasTile,
  listStoredLayers,
  putTile,
  putTiles,
  storedTileKeys,
  subscribeTiles,
  tileKey,
} from "./geoMapTileStore";

/**
 * Creates a tile to save.
 *
 * @param layer - Layer name.
 * @param z - Zoom level.
 * @param x - Column.
 * @param y - Row.
 * @param bytes - Size of the tile data.
 * @returns The tile.
 */
const tile = (
  layer: string,
  z: number,
  x: number,
  y: number,
  bytes = 3
): GeoMapNewTile => ({
  layer,
  z,
  x,
  y,
  url: `https://tiles.example/${z}/${x}/${y}.png`,
  data: new Blob(["x".repeat(bytes)], { type: "image/png" }),
});

/**
 * Opens a separate connection to the tile database, as another tab would.
 *
 * @returns The database.
 */
const openDatabase = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    /** The open request. */
    const request = indexedDB.open("forest-geomap");
    /** Resolves with the database. */
    request.onsuccess = () => resolve(request.result);
    /** Rejects with the error. */
    request.onerror = () => reject(request.error);
  });

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
  vi.setSystemTime(new Date("2026-12-04T10:00:00Z"));
});

afterEach(async () => {
  await clearTiles();
  vi.runOnlyPendingTimers();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("tileKey", () => {
  it("joins the layer, zoom, column and row", () => {
    expect(tileKey("osm", 12, 2047, 1362)).toBe("osm/12/2047/1362");
  });
});

describe("tile database", () => {
  it("keeps tiles in the forest-geomap database, version 1, keyed and indexed by layer", async () => {
    await putTile(tile("osm", 1, 0, 1));
    /** A second connection to the database. */
    const db = await openDatabase();
    /** The tile store. */
    const store = db.transaction("tiles", "readonly").objectStore("tiles");

    expect(db.version).toBe(1);
    expect([...db.objectStoreNames]).toEqual(["tiles"]);
    expect(store.keyPath).toBe("key");
    expect(store.index("layer").keyPath).toBe("layer");
    db.close();
  });
});

describe("putTile and getTile", () => {
  it("saves a tile with its key, size and time", async () => {
    await putTile(tile("osm", 1, 0, 1, 5));

    expect(await getTile("osm", 1, 0, 1)).toMatchObject({
      key: "osm/1/0/1",
      layer: "osm",
      z: 1,
      x: 0,
      y: 1,
      url: "https://tiles.example/1/0/1.png",
      size: 5,
      createdAt: Date.parse("2026-12-04T10:00:00Z"),
    });
  });

  it("returns undefined for a tile that is not saved", async () => {
    await putTile(tile("osm", 1, 0, 1));

    expect(await getTile("osm", 1, 1, 1)).toBeUndefined();
    expect(await getTile("other", 1, 0, 1)).toBeUndefined();
  });

  it("replaces a saved copy", async () => {
    await putTile(tile("osm", 1, 0, 1, 3));
    vi.setSystemTime(new Date("2026-12-05T10:00:00Z"));
    await putTile(tile("osm", 1, 0, 1, 8));

    expect(await countTiles()).toBe(1);
    expect(await getTile("osm", 1, 0, 1)).toMatchObject({
      size: 8,
      createdAt: Date.parse("2026-12-05T10:00:00Z"),
    });
  });
});

describe("hasTile", () => {
  it("tells whether a tile is saved", async () => {
    await putTile(tile("osm", 1, 0, 1));

    expect(await hasTile("osm", 1, 0, 1)).toBe(true);
    expect(await hasTile("osm", 1, 0, 0)).toBe(false);
  });
});

describe("putTiles", () => {
  it("saves every tile at the same time", async () => {
    await putTiles([tile("osm", 1, 0, 0), tile("osm", 1, 0, 1)]);

    expect(await countTiles()).toBe(2);
    expect((await getTile("osm", 1, 0, 0))?.createdAt).toBe(
      (await getTile("osm", 1, 0, 1))?.createdAt
    );
  });

  it("does nothing for no tiles", async () => {
    /** Change listener. */
    const listener = vi.fn();
    subscribeTiles(listener);

    await putTiles([]);
    vi.runOnlyPendingTimers();

    expect(await countTiles()).toBe(0);
    expect(listener).not.toHaveBeenCalled();
  });
});

describe("storedTileKeys", () => {
  it("lists one layer's keys at one zoom level", async () => {
    await putTiles([
      tile("osm", 1, 0, 0),
      tile("osm", 1, 1, 1),
      tile("osm", 2, 0, 0),
      tile("satellite", 1, 0, 0),
    ]);

    expect(await storedTileKeys("osm", 1)).toEqual(
      new Set(["osm/1/0/0", "osm/1/1/1"])
    );
  });

  it("leaves out a layer whose name starts with the layer and zoom", async () => {
    await putTiles([tile("osm", 1, 0, 0), tile("osm/1", 2, 3, 4)]);

    expect(await storedTileKeys("osm", 1)).toEqual(new Set(["osm/1/0/0"]));
    expect(await storedTileKeys("osm/1", 2)).toEqual(new Set(["osm/1/2/3/4"]));
  });

  it("returns an empty set when nothing is saved", async () => {
    expect(await storedTileKeys("osm", 1)).toEqual(new Set());
  });
});

describe("countTiles", () => {
  it("counts every tile, or one layer's", async () => {
    await putTiles([
      tile("osm", 1, 0, 0),
      tile("osm", 1, 0, 1),
      tile("satellite", 1, 0, 0),
    ]);

    expect(await countTiles()).toBe(3);
    expect(await countTiles("osm")).toBe(2);
    expect(await countTiles("none")).toBe(0);
  });
});

describe("listStoredLayers", () => {
  it("summarises each layer's tiles", async () => {
    await putTiles([tile("osm", 3, 0, 0, 10), tile("satellite", 2, 0, 0, 1)]);
    vi.setSystemTime(new Date("2026-12-05T10:00:00Z"));
    await putTiles([tile("osm", 5, 0, 0, 20), tile("osm", 4, 0, 0, 30)]);

    expect(
      (await listStoredLayers()).toSorted((a, b) =>
        a.layer.localeCompare(b.layer)
      )
    ).toEqual([
      {
        layer: "osm",
        count: 3,
        size: 60,
        minZoom: 3,
        maxZoom: 5,
        updatedAt: Date.parse("2026-12-05T10:00:00Z"),
      },
      {
        layer: "satellite",
        count: 1,
        size: 1,
        minZoom: 2,
        maxZoom: 2,
        updatedAt: Date.parse("2026-12-04T10:00:00Z"),
      },
    ]);
  });

  it("returns no layers when nothing is saved", async () => {
    expect(await listStoredLayers()).toEqual([]);
  });
});

describe("deleteLayerTiles", () => {
  it("deletes only that layer's tiles", async () => {
    await putTiles([
      tile("osm", 1, 0, 0),
      tile("osm", 2, 0, 0),
      tile("osm/1", 1, 0, 0),
      tile("satellite", 1, 0, 0),
    ]);

    await deleteLayerTiles("osm");

    expect(await countTiles("osm")).toBe(0);
    expect(await countTiles()).toBe(2);
  });

  it("does nothing for a layer with no tiles", async () => {
    await putTile(tile("osm", 1, 0, 0));

    await deleteLayerTiles("none");

    expect(await countTiles()).toBe(1);
  });
});

describe("clearTiles", () => {
  it("deletes every tile", async () => {
    await putTiles([tile("osm", 1, 0, 0), tile("satellite", 1, 0, 0)]);

    await clearTiles();

    expect(await countTiles()).toBe(0);
  });
});

describe("subscribeTiles", () => {
  it("notifies once, 250 ms after a burst of changes", async () => {
    /** Change listener. */
    const listener = vi.fn();
    subscribeTiles(listener);

    await putTile(tile("osm", 1, 0, 0));
    await putTiles([tile("osm", 1, 0, 1)]);
    await deleteLayerTiles("satellite");
    vi.advanceTimersByTime(249);
    expect(listener).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(listener).toHaveBeenCalledOnce();
  });

  it.each([
    ["clearing", () => clearTiles()],
    ["deleting a layer", () => deleteLayerTiles("osm")],
    ["saving", () => putTile(tile("osm", 1, 0, 0))],
  ])("notifies after %s", async (_name, change) => {
    /** Change listener. */
    const listener = vi.fn();
    subscribeTiles(listener);

    await change();
    vi.runOnlyPendingTimers();

    expect(listener).toHaveBeenCalledOnce();
  });

  it("notifies every listener until it unsubscribes", async () => {
    /** Listener that stays subscribed. */
    const staying = vi.fn();
    /** Listener that unsubscribes. */
    const leaving = vi.fn();
    subscribeTiles(staying);
    /** Stops `leaving` listening. */
    const unsubscribe = subscribeTiles(leaving);

    await putTile(tile("osm", 1, 0, 0));
    vi.runOnlyPendingTimers();
    unsubscribe();
    await putTile(tile("osm", 1, 0, 1));
    vi.runOnlyPendingTimers();

    expect(staying).toHaveBeenCalledTimes(2);
    expect(leaving).toHaveBeenCalledOnce();
  });
});

describe("estimateStorage", () => {
  it("returns null when the browser has no storage estimate", async () => {
    expect(await estimateStorage()).toBeNull();
  });

  it("returns the browser's usage and quota, defaulting missing ones to 0", async () => {
    /** Stub storage manager. */
    const estimate = vi
      .fn<() => Promise<StorageEstimate>>()
      .mockResolvedValueOnce({ usage: 1024, quota: 4096 })
      .mockResolvedValueOnce({});
    vi.stubGlobal("navigator", { storage: { estimate } });

    expect(await estimateStorage()).toEqual({ usage: 1024, quota: 4096 });
    expect(await estimateStorage()).toEqual({ usage: 0, quota: 0 });
  });
});
