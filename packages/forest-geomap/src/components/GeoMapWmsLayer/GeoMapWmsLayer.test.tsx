import { createTheme } from "@mui/material/styles";
import { CRS, point, TileLayer } from "leaflet";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderMap,
  RenderMapOptions,
  waitFor,
} from "../../../tests/utils/render";
import GeoMapWmsLayer, { GeoMapWmsLayerProps } from "./GeoMapWmsLayer";

/** A WMS roads layer. */
const props: GeoMapWmsLayerProps = {
  name: "roads",
  url: "https://wms.example/service",
  layers: "roads,rivers",
};

/**
 * Renders a WMS layer in a map and waits for it to be on the map.
 *
 * @param overrides - Layer props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result and helpers to read the layer.
 */
async function renderLayer(
  overrides: Partial<GeoMapWmsLayerProps> = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(
    <GeoMapWmsLayer {...props} {...overrides} />,
    options
  );

  /**
   * Returns the registered layer entry.
   *
   * @returns The entry.
   */
  const entry = () => rendered.geoMap().layers[0];

  /**
   * Returns the registered Leaflet layer.
   *
   * @returns The WMS layer.
   */
  const layer = () => {
    /** The layer. */
    const current = entry()?.layer;
    if (!(current instanceof TileLayer.WMS)) throw new Error("Not WMS");
    return current;
  };

  await waitFor(() =>
    expect(rendered.geoMap().map?.hasLayer(layer())).toBe(true)
  );

  /**
   * Returns the query of a tile's `GetMap` request.
   *
   * @returns The request parameters.
   */
  const query = () =>
    new URL(layer().getTileUrl(Object.assign(point(1, 2), { z: 10 })))
      .searchParams;

  return { ...rendered, entry, layer, query };
}

describe("GeoMapWmsLayer", () => {
  it("registers a WMS base layer", async () => {
    expect((await renderLayer()).entry()).toMatchObject({
      name: "roads",
      kind: "wms",
      base: true,
      offline: undefined,
    });
  });

  it("requests 256-pixel PNG tiles with WMS 1.1.1 in Web Mercator by default", async () => {
    /** The request parameters. */
    const query = (await renderLayer()).query();

    expect(Object.fromEntries(query)).toMatchObject({
      service: "WMS",
      request: "GetMap",
      layers: "roads,rivers",
      styles: "",
      format: "image/png",
      transparent: "false",
      version: "1.1.1",
      srs: "EPSG:3857",
      width: "256",
      height: "256",
    });
  });

  it("requests what its props ask for", async () => {
    /** The request parameters. */
    const query = (
      await renderLayer({
        styles: "night",
        format: "image/jpeg",
        transparent: true,
        version: "1.3.0",
        crs: CRS.EPSG4326,
        tileSize: 512,
      })
    ).query();

    expect(Object.fromEntries(query)).toMatchObject({
      styles: "night",
      format: "image/jpeg",
      transparent: "true",
      version: "1.3.0",
      crs: "EPSG:4326",
      width: "512",
      height: "512",
    });
  });

  it("adds its extra parameters to every request", async () => {
    expect(
      (await renderLayer({ params: { TIME: "2024", DIM: 3 } }))
        .query()
        .get("TIME")
    ).toBe("2024");
  });

  it("sends upper-case parameter names when asked", async () => {
    /** The request parameters. */
    const query = (await renderLayer({ uppercase: true })).query();

    expect(query.get("LAYERS")).toBe("roads,rivers");
    expect(query.has("BBOX")).toBe(true);
  });

  it("passes its zoom limits and attribution to Leaflet", async () => {
    expect(
      (
        await renderLayer({ minZoom: 4, maxZoom: 14, attribution: "© WMS" })
      ).layer().options
    ).toMatchObject({ minZoom: 4, maxZoom: 14, attribution: "© WMS" });
  });

  it("keeps the Leaflet layer when re-rendered with equal parameters", async () => {
    /** The rendered layer. */
    const { layer, rerenderMap } = await renderLayer({
      params: { TIME: "2024" },
    });
    /** The first layer. */
    const first = layer();

    rerenderMap(<GeoMapWmsLayer {...props} params={{ TIME: "2024" }} />);
    expect(layer()).toBe(first);

    rerenderMap(<GeoMapWmsLayer {...props} params={{ TIME: "2025" }} />);
    await waitFor(() => expect(layer()).not.toBe(first));
  });

  it("can be saved, with the same URLs Leaflet requests", async () => {
    /** The rendered layer. */
    const { entry, layer } = await renderLayer({
      offline: "cache-first",
      tileSize: 512,
      maxZoom: 14,
    });

    expect(entry().offline).toMatchObject({ tileSize: 512, maxZoom: 14 });
    expect(entry().offline?.getTileUrl(10, 1, 2)).toBe(
      layer().getTileUrl(Object.assign(point(1, 2), { z: 10 }))
    );
  });

  it("reads default props from the theme", async () => {
    expect(
      (
        await renderLayer(
          {},
          {
            theme: createTheme({
              components: {
                ForestGeoMapWmsLayer: {
                  defaultProps: { format: "image/webp", transparent: true },
                },
              },
            }),
          }
        )
      )
        .query()
        .get("format")
    ).toBe("image/webp");
  });
});

describe("GeoMapWmsLayer accessibility", () => {
  it("has no violations", async () => {
    await renderLayer();

    await expectNoA11yViolations();
  });
});
