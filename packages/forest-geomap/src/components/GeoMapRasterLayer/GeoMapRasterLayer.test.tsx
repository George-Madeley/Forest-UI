import { createTheme } from "@mui/material/styles";
import { point, TileLayer } from "leaflet";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { layersOf } from "../../../tests/utils/leaflet";
import {
  renderMap,
  RenderMapOptions,
  waitFor,
} from "../../../tests/utils/render";
import GeoMapRasterLayer, { GeoMapRasterLayerProps } from "./GeoMapRasterLayer";

/** An OpenStreetMap-style layer. */
const props: GeoMapRasterLayerProps = {
  name: "osm",
  url: "https://{s}.tile.example/{z}/{x}/{y}.png",
};

/**
 * Renders a raster layer in a map and waits for it to be registered.
 *
 * @param overrides - Layer props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result and helpers to find the layer.
 */
async function renderLayer(
  overrides: Partial<GeoMapRasterLayerProps> = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(
    <GeoMapRasterLayer {...props} {...overrides} />,
    options
  );
  await waitFor(() => expect(rendered.geoMap().layers).toHaveLength(1));

  /**
   * Returns the Leaflet map.
   *
   * @returns The map.
   */
  const map = () => {
    /** The map. */
    const current = rendered.geoMap().map;
    if (!current) throw new Error("No map");
    return current;
  };

  /**
   * Returns the registered layer entry.
   *
   * @returns The entry.
   */
  const entry = () => rendered.geoMap().layers[0];

  /**
   * Returns the registered Leaflet layer.
   *
   * @returns The tile layer.
   */
  const layer = () => {
    /** The layer. */
    const current = entry().layer;
    if (!(current instanceof TileLayer)) throw new Error("Not a tile layer");
    return current;
  };

  return { ...rendered, map, entry, layer };
}

describe("GeoMapRasterLayer", () => {
  it("registers a raster base layer and shows it on the map", async () => {
    /** The rendered layer. */
    const { entry, layer, map } = await renderLayer({ title: "Streets" });

    expect(entry()).toMatchObject({
      name: "osm",
      title: "Streets",
      kind: "raster",
      base: true,
      offline: undefined,
    });
    await waitFor(() => expect(map().hasLayer(layer())).toBe(true));
    expect(layersOf(map(), TileLayer)).toEqual([layer()]);
  });

  it("loads tiles from the URL template, rotating the a, b and c subdomains", async () => {
    /** The rendered layer. */
    const { layer } = await renderLayer();

    expect(layer().options.subdomains).toEqual(["a", "b", "c"]);
    expect(layer().getTileUrl(Object.assign(point(1, 2), { z: 10 }))).toMatch(
      /^https:\/\/[abc]\.tile\.example\/10\/1\/2\.png$/
    );
  });

  it.each<[string, string | string[], string | string[]]>([
    ["a string of letters", "xyz", ["x", "y", "z"]],
    ["a list", ["t1", "t2"], ["t1", "t2"]],
    ["a one-item list", ["tiles"], ["tiles"]],
    ["a comma-separated string", "t1,t2", ["t1", "t2"]],
  ])("accepts subdomains as %s", async (_name, subdomains, expected) => {
    expect(
      (await renderLayer({ subdomains })).layer().options.subdomains
    ).toEqual(expected);
  });

  it("passes its tile options to Leaflet", async () => {
    expect(
      (
        await renderLayer({
          attribution: "© Example",
          minZoom: 3,
          maxZoom: 17,
          maxNativeZoom: 15,
          tileSize: 512,
          tms: true,
        })
      ).layer().options
    ).toMatchObject({
      attribution: "© Example",
      minZoom: 3,
      maxZoom: 17,
      maxNativeZoom: 15,
      tileSize: 512,
      tms: true,
    });
  });

  it("keeps Leaflet's defaults for options it isn't given", async () => {
    expect((await renderLayer()).layer().options).toMatchObject({
      tileSize: 256,
      tms: false,
      minZoom: 0,
      maxZoom: 18,
    });
  });

  it("shows its attribution while it is on the map", async () => {
    /** The rendered layer. */
    const { container } = await renderLayer({ attribution: "© Example" });

    await waitFor(() =>
      expect(
        container.querySelector(".leaflet-control-attribution")
      ).toHaveTextContent("© Example")
    );
  });

  it("replaces the Leaflet layer when the URL changes", async () => {
    /** The rendered layer. */
    const { layer, map, rerenderMap } = await renderLayer();
    /** The first layer. */
    const first = layer();

    rerenderMap(
      <GeoMapRasterLayer
        name="osm"
        url="https://other.example/{z}/{x}/{y}.png"
      />
    );

    await waitFor(() => expect(layer()).not.toBe(first));
    await waitFor(() => expect(map().hasLayer(layer())).toBe(true));
    expect(map().hasLayer(first)).toBe(false);
  });

  it("keeps the Leaflet layer when only its opacity changes", async () => {
    /** The rendered layer. */
    const { layer, rerenderMap } = await renderLayer();
    /** The first layer. */
    const first = layer();

    rerenderMap(<GeoMapRasterLayer {...props} opacity={0.4} />);

    await waitFor(() => expect(layer().options.opacity).toBe(0.4));
    expect(layer()).toBe(first);
  });

  it("starts a hidden overlay off the map", async () => {
    /** The rendered layer. */
    const { entry, layer, map } = await renderLayer({
      base: false,
      defaultVisible: false,
    });

    expect(entry()).toMatchObject({ base: false, visible: false });
    expect(map().hasLayer(layer())).toBe(false);
  });

  it("removes the layer when unmounted", async () => {
    /** The rendered layer. */
    const { layer, map, rerenderMap, geoMap } = await renderLayer();
    /** The layer. */
    const current = layer();

    rerenderMap(null);

    await waitFor(() => expect(geoMap().layers).toEqual([]));
    expect(map().hasLayer(current)).toBe(false);
  });

  describe("offline", () => {
    it("can be saved, using its own grid, zoom levels and URLs", async () => {
      /** The rendered layer. */
      const { entry } = await renderLayer({
        offline: "cache-first",
        subdomains: ["t"],
        tileSize: 512,
        minZoom: 2,
        maxNativeZoom: 15,
      });

      expect(entry().offline).toMatchObject({
        tileSize: 512,
        zoomOffset: 0,
        minZoom: 2,
        maxZoom: 15,
      });
      expect(entry().offline?.getTileUrl(12, 2047, 1362)).toBe(
        "https://t.tile.example/12/2047/1362.png"
      );
    });

    it("loads saved tiles", async () => {
      /** The rendered layer. */
      const { layer } = await renderLayer({ offline: "network-first" });

      expect(Object.prototype.hasOwnProperty.call(layer(), "createTile")).toBe(
        true
      );
    });

    it("loads tiles from the network only without offline", async () => {
      /** The rendered layer. */
      const { layer } = await renderLayer();

      expect(Object.prototype.hasOwnProperty.call(layer(), "createTile")).toBe(
        false
      );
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
                ForestGeoMapRasterLayer: {
                  defaultProps: { attribution: "© Theme", tileSize: 512 },
                },
              },
            }),
          }
        )
      ).layer().options
    ).toMatchObject({ attribution: "© Theme", tileSize: 512 });
  });
});

describe("GeoMapRasterLayer accessibility", () => {
  it("has no violations with its tiles and attribution shown", async () => {
    await renderLayer({ attribution: "© OpenStreetMap" });

    await expectNoA11yViolations();
  });
});
