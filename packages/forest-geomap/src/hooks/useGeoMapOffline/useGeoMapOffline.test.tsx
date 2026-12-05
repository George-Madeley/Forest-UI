import { latLngBounds, Map as LeafletMap, tileLayer } from "leaflet";
import { afterEach, describe, expect, it, vi } from "vitest";

import { mockGeoMapContext } from "../../../tests/utils/context";
import { act, renderHook, waitFor } from "../../../tests/utils/render";
import {
  GeoMapContextValue,
  GeoMapLayerEntry,
} from "../../contexts/geoMapContext";
import { GeoMapBounds, GeoMapOfflineSource } from "../../utils/geoMapTiles";
import { clearTiles, countTiles, putTile } from "../../utils/geoMapTileStore";
import useGeoMapOffline from "./useGeoMapOffline";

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
const london: GeoMapBounds = [
  [51.28, -0.51],
  [51.69, 0.33],
];

/** Maps created by a test, removed after it. */
const maps: LeafletMap[] = [];

afterEach(async () => {
  maps.splice(0).forEach((map) => map.remove());
  await clearTiles();
  vi.unstubAllGlobals();
});

/**
 * Creates a registered layer entry.
 *
 * @param name - Layer name.
 * @param offline - The layer's offline source.
 * @returns The entry.
 */
const entry = (
  name: string,
  offline?: GeoMapOfflineSource
): GeoMapLayerEntry => ({
  name,
  title: name,
  kind: "raster",
  base: true,
  visible: true,
  setVisible: vi.fn(),
  layer: tileLayer(""),
  order: 0,
  offline,
});

/**
 * Creates a map whose view is Greater London.
 *
 * @returns The map.
 */
function londonMap() {
  /** The map. */
  const map = new LeafletMap(document.createElement("div")).setView(
    [51.5, 0],
    10
  );
  vi.spyOn(map, "getBounds").mockReturnValue(latLngBounds(...london));
  maps.push(map);
  return map;
}

/**
 * Renders the hook in a mock map state.
 *
 * @param state - Map state fields.
 * @param layerName - The layer to save.
 * @returns The rendered hook.
 */
function renderOffline(
  state: Partial<GeoMapContextValue> = {},
  layerName?: string
) {
  return renderHook(() => useGeoMapOffline(layerName), {
    wrapper: mockGeoMapContext({
      layers: [entry("osm", source), entry("live")],
      baseLayer: "osm",
      ...state,
    }).wrapper,
  });
}

/**
 * Answers every tile request with a small image.
 *
 * @returns The fetch spy.
 */
const serveTiles = () =>
  vi
    .spyOn(globalThis, "fetch")
    .mockImplementation(async () => new Response("png"));

/**
 * Holds every tile request until released.
 *
 * @returns Releases the held requests.
 */
function holdTiles() {
  /** Releases the held requests. */
  let release = () => {};
  /** Resolves once released. */
  const released = new Promise<void>((resolve) => (release = resolve));
  vi.spyOn(globalThis, "fetch").mockImplementation(async (_url, init) => {
    await Promise.race([
      released,
      new Promise((_resolve, reject) =>
        init?.signal?.addEventListener("abort", () =>
          reject(init.signal?.reason)
        )
      ),
    ]);
    return new Response("png");
  });
  return release;
}

describe("useGeoMapOffline", () => {
  describe("layer", () => {
    it("targets the active base layer by default", () => {
      expect(renderOffline().result.current).toMatchObject({
        layer: { name: "osm" },
        supported: true,
      });
    });

    it("targets the named layer", () => {
      expect(renderOffline({}, "live").result.current).toMatchObject({
        layer: { name: "live" },
        supported: false,
      });
    });

    it("has no layer when the name isn't registered", () => {
      expect(renderOffline({}, "none").result.current).toMatchObject({
        layer: null,
        supported: false,
        savedCount: null,
      });
    });
  });

  describe("savedCount", () => {
    it("counts the layer's saved tiles, and follows changes", async () => {
      await putTile({
        layer: "osm",
        z: 1,
        x: 0,
        y: 0,
        url: "https://t/1/0/0.png",
        data: new Blob(["png"]),
      });
      /** The rendered hook. */
      const { result } = renderOffline();

      await waitFor(() => expect(result.current.savedCount).toBe(1));

      await putTile({
        layer: "osm",
        z: 1,
        x: 0,
        y: 1,
        url: "https://t/1/0/1.png",
        data: new Blob(["png"]),
      });
      await waitFor(() => expect(result.current.savedCount).toBe(2));
    });
  });

  describe("savedCount without a layer", () => {
    it("resets to null when the layer goes away, and while another loads", async () => {
      await putTile({
        layer: "osm",
        z: 1,
        x: 0,
        y: 0,
        url: "https://t/1/0/0.png",
        data: new Blob(["png"]),
      });
      /** The hook, rendered for a layer chosen by prop. */
      const { result, rerender } = renderHook(
        ({ name }: { name: string }) => useGeoMapOffline(name),
        {
          initialProps: { name: "osm" },
          wrapper: mockGeoMapContext({
            layers: [entry("osm", source), entry("live")],
            baseLayer: "osm",
          }).wrapper,
        }
      );
      await waitFor(() => expect(result.current.savedCount).toBe(1));

      rerender({ name: "missing" });
      expect(result.current.layer).toBeNull();
      expect(result.current.savedCount).toBeNull();

      rerender({ name: "osm" });
      await waitFor(() => expect(result.current.savedCount).toBe(1));
      rerender({ name: "live" });
      expect(result.current.savedCount).toBeNull();
    });
  });

  describe("viewBounds", () => {
    it("returns null without a map", () => {
      expect(renderOffline().result.current.viewBounds()).toBeNull();
    });

    it("returns the map's view", () => {
      expect(
        renderOffline({ map: londonMap() }).result.current.viewBounds()
      ).toEqual(london);
    });

    it("clamps the view to the Web Mercator world", () => {
      /** A map zoomed out past the world's edges. */
      const map = londonMap();
      vi.mocked(map.getBounds).mockReturnValue(
        latLngBounds([-89, -200], [89, 200])
      );

      expect(renderOffline({ map }).result.current.viewBounds()).toEqual([
        [-85.05, -180],
        [85.05, 180],
      ]);
    });
  });

  describe("viewBounds across the antimeridian", () => {
    it.each([
      ["170 to 190", 170, 190, 170, -170],
      ["190 to 210", 190, 210, -170, -150],
      ["-190 to -170", -190, -170, 170, -170],
    ])(
      "wraps a view from %s",
      (_name, west, east, wrappedWest, wrappedEast) => {
        /** A map showing the given longitudes. */
        const map = londonMap();
        vi.mocked(map.getBounds).mockReturnValue(
          latLngBounds([-10, west], [10, east])
        );

        expect(renderOffline({ map }).result.current.viewBounds()).toEqual([
          [-10, wrappedWest],
          [10, wrappedEast],
        ]);
      }
    );

    it("estimates the tiles on both sides of the antimeridian", () => {
      /** A map showing longitudes 170 to 190. */
      const map = londonMap();
      vi.mocked(map.getBounds).mockReturnValue(
        latLngBounds([-10, 170], [10, 190])
      );
      /** The rendered hook. */
      const { result } = renderOffline({ map });

      expect(result.current.estimate(4, 4)).toBe(
        result.current.estimate(4, 4, [
          [-10, 170],
          [10, 180],
        ]) +
          result.current.estimate(4, 4, [
            [-10, -180],
            [10, -170],
          ])
      );
    });
  });

  describe("estimate", () => {
    it("counts the tiles of the given bounds", () => {
      expect(renderOffline().result.current.estimate(2, 3, london)).toBe(4);
    });

    it("counts the tiles of the view by default", () => {
      expect(
        renderOffline({ map: londonMap() }).result.current.estimate(2, 3)
      ).toBe(4);
    });

    it("counts nothing without bounds or an offline source", () => {
      expect(renderOffline().result.current.estimate(2, 3)).toBe(0);
      expect(
        renderOffline({}, "live").result.current.estimate(2, 3, london)
      ).toBe(0);
    });
  });

  describe("download", () => {
    it("saves the view's tiles and reports progress", async () => {
      serveTiles();
      /** The rendered hook. */
      const { result } = renderOffline({ map: londonMap() });

      /** The result of the download. */
      let outcome: Awaited<ReturnType<typeof result.current.download>> = null;
      await act(async () => {
        outcome = await result.current.download({ minZoom: 2, maxZoom: 3 });
      });

      expect(outcome).toEqual({
        done: 4,
        skipped: 0,
        failed: 0,
        total: 4,
        cancelled: false,
      });
      expect(result.current.progress).toEqual({
        done: 4,
        skipped: 0,
        failed: 0,
        total: 4,
      });
      expect(result.current.downloading).toBe(false);
      expect(await countTiles("osm")).toBe(4);
      await waitFor(() => expect(result.current.savedCount).toBe(4));
    });

    it("saves the given bounds with the given concurrency", async () => {
      /** The fetch spy. */
      const fetch = serveTiles();
      /** The rendered hook. */
      const { result } = renderOffline();

      await act(() =>
        result.current.download({
          minZoom: 2,
          maxZoom: 2,
          bounds: london,
          concurrency: 1,
        })
      );

      expect(fetch).toHaveBeenCalledTimes(2);
    });

    it("asks the browser to keep the saved tiles", async () => {
      serveTiles();
      /** Requests persistent storage. */
      const persist = vi.fn(async () => true);
      vi.stubGlobal("navigator", { storage: { persist } });
      /** The rendered hook. */
      const { result } = renderOffline();

      await act(() =>
        result.current.download({ minZoom: 2, maxZoom: 2, bounds: london })
      );

      expect(persist).toHaveBeenCalledOnce();
    });

    it.each([
      ["the layer can't be saved", "live", {}],
      ["there are no bounds", "osm", {}],
    ])("does nothing when %s", async (_name, layerName, state) => {
      /** The fetch spy. */
      const fetch = serveTiles();
      /** The rendered hook. */
      const { result } = renderOffline(state, layerName);

      expect(
        await result.current.download({
          minZoom: 2,
          maxZoom: 2,
          bounds: layerName === "live" ? london : undefined,
        })
      ).toBeNull();
      expect(fetch).not.toHaveBeenCalled();
      expect(result.current.downloading).toBe(false);
    });

    it("is downloading until it finishes", async () => {
      /** Releases the held requests. */
      const release = holdTiles();
      /** The rendered hook. */
      const { result } = renderOffline();

      /** The running download. */
      let running: ReturnType<typeof result.current.download> | undefined;
      act(() => {
        running = result.current.download({
          minZoom: 2,
          maxZoom: 2,
          bounds: london,
        });
      });
      expect(result.current.downloading).toBe(true);

      release();
      await act(() => running);
      expect(result.current.downloading).toBe(false);
    });
  });

  describe("cancel", () => {
    it("cancels the running download", async () => {
      holdTiles();
      /** The rendered hook. */
      const { result } = renderOffline();
      /** The running download. */
      let running: ReturnType<typeof result.current.download> | undefined;
      act(() => {
        running = result.current.download({
          minZoom: 2,
          maxZoom: 2,
          bounds: london,
        });
      });

      act(() => result.current.cancel());

      await act(async () => {
        expect(await running).toMatchObject({ cancelled: true, done: 0 });
      });
      expect(result.current.downloading).toBe(false);
    });

    it("cancels the running download when another starts", async () => {
      /** Releases the held requests. */
      const release = holdTiles();
      /** The rendered hook. */
      const { result } = renderOffline();
      /** The first download. */
      let first: ReturnType<typeof result.current.download> | undefined;
      act(() => {
        first = result.current.download({
          minZoom: 2,
          maxZoom: 2,
          bounds: london,
        });
      });

      /** The second download. */
      let second: ReturnType<typeof result.current.download> | undefined;
      act(() => {
        second = result.current.download({
          minZoom: 3,
          maxZoom: 3,
          bounds: london,
        });
      });
      await act(async () => {
        expect(await first).toMatchObject({ cancelled: true });
      });
      expect(result.current.downloading).toBe(true);

      release();
      await act(async () => {
        expect(await second).toMatchObject({ cancelled: false, done: 2 });
      });
      expect(result.current.downloading).toBe(false);
    });

    it("keeps a replaced download's progress out of the new one's", async () => {
      /** Releases the held requests. */
      const release = holdTiles();
      /** The rendered hook. */
      const { result } = renderOffline();
      /** The first download, of 2 tiles. */
      let first: ReturnType<typeof result.current.download> | undefined;
      act(() => {
        first = result.current.download({
          minZoom: 2,
          maxZoom: 2,
          bounds: london,
        });
      });
      /** The second download, of 4 tiles. */
      let second: ReturnType<typeof result.current.download> | undefined;
      act(() => {
        second = result.current.download({
          minZoom: 3,
          maxZoom: 4,
          bounds: london,
        });
      });
      await act(async () => {
        await first;
      });

      expect([null, 4]).toContain(result.current.progress?.total ?? null);

      release();
      await act(async () => {
        await second;
      });
      expect(result.current.progress?.total).toBe(4);
    });

    it("cancels the running download on unmount", async () => {
      holdTiles();
      /** The rendered hook. */
      const { result, unmount } = renderOffline();
      /** The running download. */
      let running: ReturnType<typeof result.current.download> | undefined;
      act(() => {
        running = result.current.download({
          minZoom: 2,
          maxZoom: 2,
          bounds: london,
        });
      });

      unmount();

      expect(await running).toMatchObject({ cancelled: true });
    });
  });

  describe("clear", () => {
    it("deletes only the layer's saved tiles", async () => {
      await putTile({
        layer: "osm",
        z: 1,
        x: 0,
        y: 0,
        url: "https://t/1/0/0.png",
        data: new Blob(["png"]),
      });
      await putTile({
        layer: "satellite",
        z: 1,
        x: 0,
        y: 0,
        url: "https://s/1/0/0.png",
        data: new Blob(["png"]),
      });
      /** The rendered hook. */
      const { result } = renderOffline();
      await waitFor(() => expect(result.current.savedCount).toBe(1));

      await act(() => result.current.clear());

      expect(await countTiles()).toBe(1);
      await waitFor(() => expect(result.current.savedCount).toBe(0));
    });

    it("does nothing without a layer", async () => {
      await putTile({
        layer: "osm",
        z: 1,
        x: 0,
        y: 0,
        url: "https://t/1/0/0.png",
        data: new Blob(["png"]),
      });

      await renderOffline({}, "none").result.current.clear();

      expect(await countTiles()).toBe(1);
    });
  });
});
