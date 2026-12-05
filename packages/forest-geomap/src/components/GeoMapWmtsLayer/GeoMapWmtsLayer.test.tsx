import { createTheme } from "@mui/material/styles";
import { point, TileLayer } from "leaflet";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderMap,
  RenderMapOptions,
  waitFor,
} from "../../../tests/utils/render";
import GeoMapWmtsLayer, { GeoMapWmtsLayerProps } from "./GeoMapWmtsLayer";

/** A WMTS layer requested with key-value pairs. */
const props: GeoMapWmtsLayerProps = {
  name: "ortho",
  url: "https://wmts.example/service",
  layer: "orthophoto",
  tileMatrixSet: "GoogleMapsCompatible",
};

/** A REST resource URL template. */
const restUrl =
  "https://wmts.example/{Layer}/{Style}/{TileMatrixSet}/{TileMatrix}/{TileRow}/{TileCol}.png";

/**
 * Builds a tile matrix identifier with the set's prefix.
 *
 * @param zoom - Zoom level.
 * @returns The identifier.
 */
const prefixedMatrix = (zoom: number) => `EPSG:3857:${zoom}`;

/**
 * Renders a WMTS layer in a map at zoom 10 and waits for it to be on the map.
 *
 * @param overrides - Layer props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result and helpers to read the layer.
 */
async function renderLayer(
  overrides: Partial<GeoMapWmtsLayerProps> = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(
    <GeoMapWmtsLayer {...props} {...overrides} />,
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
   * @returns The tile layer.
   */
  const layer = () => {
    /** The layer. */
    const current = entry()?.layer;
    if (!(current instanceof TileLayer)) throw new Error("Not a tile layer");
    return current;
  };

  await waitFor(() =>
    expect(rendered.geoMap().map?.hasLayer(layer())).toBe(true)
  );

  /**
   * Returns the URL Leaflet requests for column 511, row 340 at zoom 10.
   *
   * @returns The URL.
   */
  const tileUrl = () =>
    layer().getTileUrl(Object.assign(point(511, 340), { z: 10 }));

  return { ...rendered, entry, layer, tileUrl };
}

describe("GeoMapWmtsLayer", () => {
  it("registers a WMTS base layer", async () => {
    expect((await renderLayer()).entry()).toMatchObject({
      name: "ortho",
      kind: "wmts",
      base: true,
      offline: undefined,
    });
  });

  describe("KVP", () => {
    it("requests GetTile with the default style, format and tile matrix", async () => {
      /** The tile URL. */
      const url = new URL((await renderLayer()).tileUrl());

      expect(url.origin + url.pathname).toBe("https://wmts.example/service");
      expect(Object.fromEntries(url.searchParams)).toEqual({
        SERVICE: "WMTS",
        REQUEST: "GetTile",
        VERSION: "1.0.0",
        LAYER: "orthophoto",
        STYLE: "default",
        TILEMATRIXSET: "GoogleMapsCompatible",
        FORMAT: "image/png",
        TILEMATRIX: "10",
        TILEROW: "340",
        TILECOL: "511",
      });
    });

    it("requests the given style, format, tile matrix and extra parameters", async () => {
      /** The request parameters. */
      const query = new URL(
        (
          await renderLayer({
            style: "winter",
            format: "image/jpeg",
            tileMatrix: prefixedMatrix,
            params: { TIME: "2024-01-01" },
          })
        ).tileUrl()
      ).searchParams;

      expect(Object.fromEntries(query)).toMatchObject({
        STYLE: "winter",
        FORMAT: "image/jpeg",
        TILEMATRIX: "EPSG:3857:10",
        TIME: "2024-01-01",
      });
    });

    it("adds its parameters to an endpoint that already has a query", async () => {
      /** The tile URL. */
      const url = new URL(
        (
          await renderLayer({ url: "https://wmts.example/service?key=abc" })
        ).tileUrl()
      );

      expect(url.searchParams.get("key")).toBe("abc");
      expect(url.searchParams.get("LAYER")).toBe("orthophoto");
    });
  });

  describe("REST", () => {
    it("fills in the resource URL template", async () => {
      expect(
        (await renderLayer({ requestEncoding: "REST", url: restUrl })).tileUrl()
      ).toBe(
        "https://wmts.example/orthophoto/default/GoogleMapsCompatible/10/340/511.png"
      );
    });

    it("fills in the given style, tile matrix and extra values", async () => {
      expect(
        (
          await renderLayer({
            requestEncoding: "REST",
            url: `${restUrl}?time={Time}`,
            style: "winter",
            tileMatrix: prefixedMatrix,
            params: { Time: "2024" },
          })
        ).tileUrl()
      ).toBe(
        "https://wmts.example/orthophoto/winter/GoogleMapsCompatible/EPSG:3857:10/340/511.png?time=2024"
      );
    });
  });

  it("passes its tile options to Leaflet", async () => {
    expect(
      (
        await renderLayer({
          tileSize: 512,
          maxNativeZoom: 15,
          minZoom: 3,
          maxZoom: 19,
          attribution: "© WMTS",
        })
      ).layer().options
    ).toMatchObject({
      tileSize: 512,
      maxNativeZoom: 15,
      minZoom: 3,
      maxZoom: 19,
      attribution: "© WMTS",
    });
  });

  it("keeps the Leaflet layer when re-rendered with equal parameters", async () => {
    /** The rendered layer. */
    const { layer, rerenderMap } = await renderLayer({
      params: { TIME: "2024" },
    });
    /** The first layer. */
    const first = layer();

    rerenderMap(<GeoMapWmtsLayer {...props} params={{ TIME: "2024" }} />);
    expect(layer()).toBe(first);

    rerenderMap(<GeoMapWmtsLayer {...props} params={{ TIME: "2025" }} />);
    await waitFor(() => expect(layer()).not.toBe(first));
  });

  it.each([
    ["KVP", {}],
    [
      "REST",
      { requestEncoding: "REST", url: restUrl, tileMatrix: prefixedMatrix },
    ],
  ] as const)(
    "can be saved with %s, with the same URLs Leaflet requests",
    async (_name, encoding) => {
      /** The rendered layer. */
      const { entry, tileUrl } = await renderLayer({
        ...encoding,
        offline: "cache-first",
      });

      expect(entry().offline?.getTileUrl(10, 511, 340)).toBe(tileUrl());
    }
  );

  it("reads default props from the theme", async () => {
    expect(
      new URL(
        (
          await renderLayer(
            {},
            {
              theme: createTheme({
                components: {
                  ForestGeoMapWmtsLayer: { defaultProps: { style: "night" } },
                },
              }),
            }
          )
        ).tileUrl()
      ).searchParams.get("STYLE")
    ).toBe("night");
  });
});

describe("GeoMapWmtsLayer accessibility", () => {
  it("has no violations", async () => {
    await renderLayer();

    await expectNoA11yViolations();
  });
});
