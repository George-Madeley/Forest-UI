import { createTheme } from "@mui/material/styles";
import { GridLayer, GridLayerOptions } from "leaflet";
import type { LabelRule, PaintRule, Zxy } from "protomaps-leaflet";
import { afterEach, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderMap,
  RenderMapOptions,
  waitFor,
} from "../../../tests/utils/render";
import { clearTiles, putTile } from "../../utils/geoMapTileStore";
import GeoMapVectorLayer, { GeoMapVectorLayerProps } from "./GeoMapVectorLayer";

/** Stand-ins for protomaps-leaflet, which draws on a canvas jsdom lacks. */
const protomaps = vi.hoisted(() => {
  /** Loads a tile through a `ZxySource`, by the source's URL. */
  const zxyGet = vi.fn<(url: string, c: unknown, tileSize: number) => unknown>(
    async () => ["features"]
  );

  /** Records its arguments, like protomaps' `View` and `TileCache`. */
  class Recorder {
    /** The constructor arguments. */
    args: unknown[];
    /**
     * Records the arguments.
     *
     * @param args - The constructor arguments.
     */
    constructor(...args: unknown[]) {
      this.args = args;
    }
  }

  /** Loads tiles from a URL template, through {@link zxyGet}. */
  class ZxySource {
    /**
     * Creates the source.
     *
     * @param url - Tile URL template.
     * @param allowOverzoom - Whether tiles are over-zoomed.
     */
    constructor(
      public url: string,
      public allowOverzoom: boolean
    ) {}
    /**
     * Loads a tile.
     *
     * @param c - Tile coordinates.
     * @param tileSize - Tile size.
     * @returns The tile's features.
     */
    get(c: unknown, tileSize: number) {
      return zxyGet(this.url, c, tileSize);
    }
  }

  return { zxyGet, Recorder, ZxySource };
});

vi.mock("protomaps-leaflet", async () => {
  /** Leaflet, for a real layer to stand in for the protomaps layer. */
  const leaflet = await import("leaflet");
  return {
    leafletLayer: vi.fn(() =>
      Object.assign(leaflet.gridLayer(), { views: new Map() })
    ),
    View: protomaps.Recorder,
    TileCache: protomaps.Recorder,
    ZxySource: protomaps.ZxySource,
  };
});

/** The mocked protomaps-leaflet. */
const { leafletLayer } = vi.mocked(await import("protomaps-leaflet"));

afterEach(async () => {
  await clearTiles();
});

/** A vector layer from a tile URL template. */
const props: GeoMapVectorLayerProps = {
  name: "vector",
  url: "https://tiles.example/{z}/{x}/{y}.mvt",
};

/**
 * Renders a vector layer in a map and waits for it to be registered.
 *
 * @param overrides - Layer props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result and helpers to read the layer.
 */
async function renderLayer(
  overrides: Partial<GeoMapVectorLayerProps> = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(
    <GeoMapVectorLayer {...props} {...overrides} />,
    options
  );
  await waitFor(() => expect(rendered.geoMap().layers).toHaveLength(1));

  /**
   * Returns the registered layer entry.
   *
   * @returns The entry.
   */
  const entry = () => rendered.geoMap().layers[0];

  /**
   * Returns the options of the latest protomaps layer.
   *
   * @returns The options.
   */
  const layerOptions = () => leafletLayer.mock.lastCall?.[0];

  /**
   * Returns the cached tile source the layer reads through.
   *
   * @returns The source.
   */
  const cachedSource = () => {
    /** The layer, with its views. */
    const layer = entry().layer as GridLayer & {
      views: Map<string, InstanceType<typeof protomaps.Recorder>>;
    };
    /** The tile cache of the only view. */
    const cache = layer.views.get("")?.args[0];
    if (!(cache instanceof protomaps.Recorder)) throw new Error("No cache");
    return cache.args[0] as {
      get: (c: Zxy, tileSize: number) => Promise<unknown>;
    };
  };

  return { ...rendered, entry, layerOptions, cachedSource };
}

describe("GeoMapVectorLayer", () => {
  it("registers a vector base layer and shows it on the map", async () => {
    /** The rendered layer. */
    const { entry, geoMap } = await renderLayer();

    expect(entry()).toMatchObject({
      name: "vector",
      kind: "vector",
      base: true,
      offline: undefined,
    });
    await waitFor(() =>
      expect(geoMap().map?.hasLayer(entry().layer)).toBe(true)
    );
  });

  it("uses English labels, data to zoom 15, and the light style by default", async () => {
    expect((await renderLayer()).layerOptions()).toEqual({
      url: "https://tiles.example/{z}/{x}/{y}.mvt",
      flavor: "light",
      lang: "en",
      maxDataZoom: 15,
    });
  });

  it("uses the dark style in a dark theme", async () => {
    expect(
      (
        await renderLayer(
          {},
          { theme: createTheme({ palette: { mode: "dark" } }) }
        )
      ).layerOptions()?.flavor
    ).toBe("dark");
  });

  it("passes its style, language, zoom and attribution to protomaps", async () => {
    expect(
      (
        await renderLayer({
          flavor: "grayscale",
          lang: "de",
          maxDataZoom: 14,
          attribution: "© Protomaps",
          minZoom: 2,
          maxZoom: 19,
        })
      ).layerOptions()
    ).toMatchObject({
      flavor: "grayscale",
      lang: "de",
      maxDataZoom: 14,
      attribution: "© Protomaps",
      minZoom: 2,
      maxZoom: 19,
    });
  });

  it("uses custom rules instead of a style", async () => {
    /** Paint rules. */
    const paintRules: PaintRule[] = [];
    /** Label rules. */
    const labelRules: LabelRule[] = [];

    /** The layer options. */
    const options = (
      await renderLayer({
        paintRules,
        labelRules,
        backgroundColor: "#eee",
        flavor: "dark",
      })
    ).layerOptions();

    expect(options).toMatchObject({
      paintRules,
      labelRules,
      backgroundColor: "#eee",
    });
    expect(options).not.toHaveProperty("flavor");
  });

  it("replaces the layer when its style changes", async () => {
    /** The rendered layer. */
    const { entry, rerenderMap } = await renderLayer({ flavor: "light" });
    /** The first layer. */
    const first = entry().layer;

    rerenderMap(<GeoMapVectorLayer {...props} flavor="black" />);

    await waitFor(() => expect(entry().layer).not.toBe(first));
  });

  it("applies opacity to the protomaps layer", async () => {
    /** The rendered layer. */
    const { entry } = await renderLayer({ opacity: 0.3 });

    /** The protomaps stand-in. */
    const layer = entry().layer;
    if (!(layer instanceof GridLayer)) throw new Error("Not a grid layer");
    expect((layer.options as GridLayerOptions).opacity).toBe(0.3);
  });

  describe("offline", () => {
    it("can be saved, as data tiles one zoom level below the map's", async () => {
      /** The rendered layer. */
      const { entry } = await renderLayer({
        offline: "cache-first",
        maxDataZoom: 14,
      });

      expect(entry().offline).toMatchObject({
        tileSize: 256,
        zoomOffset: -1,
        minZoom: 0,
        maxZoom: 14,
      });
      expect(entry().offline?.getTileUrl(12, 2047, 1362)).toBe(
        "https://tiles.example/12/2047/1362.mvt"
      );
    });

    it("reads data tiles through a cache sized for over-zoomed 512-pixel tiles", async () => {
      /** The rendered layer. */
      const { entry } = await renderLayer({
        offline: "cache-first",
        maxDataZoom: 14,
      });
      /** The layer's views. */
      const views = (
        entry().layer as GridLayer & {
          views: Map<string, InstanceType<typeof protomaps.Recorder>>;
        }
      ).views;

      expect(views.get("")?.args.slice(1)).toEqual([14, 1]);
      expect(
        (views.get("")?.args[0] as InstanceType<typeof protomaps.Recorder>)
          .args[1]
      ).toBe(512);
    });

    it("can't be saved from a PMTiles archive", async () => {
      /** The rendered layer. */
      const { entry } = await renderLayer({
        url: "https://tiles.example/world.pmtiles?v=2",
        offline: "cache-first",
      });

      expect(entry().offline).toBeUndefined();
    });

    /** A data tile. */
    const tile: Zxy = { z: 5, x: 15, y: 10 };

    /** Saves the data tile. */
    const saveTile = () =>
      putTile({
        layer: "vector",
        ...tile,
        url: "https://tiles.example/5/15/10.mvt",
        data: new Blob(["mvt"]),
      });

    describe("cache-first", () => {
      it("parses the saved tile instead of fetching it", async () => {
        await saveTile();
        vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:saved");
        /** Frees object URLs. */
        const revoke = vi.spyOn(URL, "revokeObjectURL").mockReturnValue();
        /** The rendered layer. */
        const { cachedSource } = await renderLayer({ offline: "cache-first" });

        expect(await cachedSource().get(tile, 512)).toEqual(["features"]);

        expect(protomaps.zxyGet).toHaveBeenCalledExactlyOnceWith(
          "blob:saved",
          tile,
          512
        );
        expect(revoke).toHaveBeenCalledWith("blob:saved");
      });

      it("fetches a tile that isn't saved", async () => {
        /** The rendered layer. */
        const { cachedSource } = await renderLayer({ offline: "cache-first" });

        await cachedSource().get(tile, 512);

        expect(protomaps.zxyGet).toHaveBeenCalledExactlyOnceWith(
          props.url,
          tile,
          512
        );
      });
    });

    describe("network-first", () => {
      it("fetches the tile", async () => {
        await saveTile();
        /** The rendered layer. */
        const { cachedSource } = await renderLayer({
          offline: "network-first",
        });

        await cachedSource().get(tile, 512);

        expect(protomaps.zxyGet).toHaveBeenCalledExactlyOnceWith(
          props.url,
          tile,
          512
        );
      });

      it("parses the saved tile when fetching fails", async () => {
        await saveTile();
        vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:saved");
        vi.spyOn(URL, "revokeObjectURL").mockReturnValue();
        protomaps.zxyGet.mockRejectedValueOnce(new TypeError("offline"));
        /** The rendered layer. */
        const { cachedSource } = await renderLayer({
          offline: "network-first",
        });

        expect(await cachedSource().get(tile, 512)).toEqual(["features"]);
        expect(protomaps.zxyGet).toHaveBeenLastCalledWith(
          "blob:saved",
          tile,
          512
        );
      });

      it("fails with the network error when the tile isn't saved", async () => {
        /** The network error. */
        const error = new TypeError("offline");
        protomaps.zxyGet.mockRejectedValueOnce(error);
        /** The rendered layer. */
        const { cachedSource } = await renderLayer({
          offline: "network-first",
        });

        await expect(cachedSource().get(tile, 512)).rejects.toBe(error);
      });

      it("doesn't fall back when the request was cancelled", async () => {
        await saveTile();
        /** Creates object URLs. */
        const createObjectURL = vi.spyOn(URL, "createObjectURL");
        protomaps.zxyGet.mockRejectedValueOnce(
          new DOMException("Cancelled", "AbortError")
        );
        /** The rendered layer. */
        const { cachedSource } = await renderLayer({
          offline: "network-first",
        });

        await expect(cachedSource().get(tile, 512)).rejects.toMatchObject({
          name: "AbortError",
        });
        expect(createObjectURL).not.toHaveBeenCalled();
      });
    });
  });

  it("reads default props from the theme", async () => {
    expect(
      (
        await renderLayer(
          {},
          {
            theme: createTheme({
              components: {
                ForestGeoMapVectorLayer: { defaultProps: { lang: "fr" } },
              },
            }),
          }
        )
      ).layerOptions()?.lang
    ).toBe("fr");
  });
});

describe("GeoMapVectorLayer accessibility", () => {
  it("has no violations", async () => {
    await renderLayer();

    await expectNoA11yViolations();
  });
});
