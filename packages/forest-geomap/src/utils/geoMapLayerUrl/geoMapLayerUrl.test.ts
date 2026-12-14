import { describe, expect, it } from "vitest";

import type { GeoMapLayerKind } from "../../contexts/geoMapContext";
import {
  checkLayerUrl,
  defaultLayerUrlProblemMessages,
  GeoMapLayerUrlProblem,
  hashLayerSource,
  layerSourceTitle,
  osmLayerSource,
  parseLayerUrl,
} from "./geoMapLayerUrl";

describe("checkLayerUrl", () => {
  it.each<[GeoMapLayerKind, string, GeoMapLayerUrlProblem | undefined]>([
    ["raster", "", "required"],
    ["wms", "   ", "required"],
    ["raster", "https://tile.example/{z}/{x}/{y}.png", undefined],
    ["raster", "https://tile.example/{z}/{x}/{-y}.png", undefined],
    ["raster", "https://tile.example/{z}/{x}.png", "missingTileParams"],
    ["raster", "https://tile.example/tiles.png", "missingTileParams"],
    ["vector", "https://example.com/map.pmtiles", undefined],
    ["vector", "anything", undefined],
    ["wms", "https://wms.example/ows?layers=roads", undefined],
    ["wms", "https://wms.example/ows?LAYERS=roads", undefined],
    ["wms", "https://wms.example/ows", "missingWmsLayers"],
    ["wms", "https://wms.example/ows?layers=", "missingWmsLayers"],
    [
      "wmts",
      "https://wmts.example/wmts?layer=roads&tilematrixset=GoogleMapsCompatible",
      undefined,
    ],
    [
      "wmts",
      "https://wmts.example/wmts?LAYER=roads&TileMatrixSet=g",
      undefined,
    ],
    ["wmts", "https://wmts.example/wmts?layer=roads", "missingWmtsParams"],
    ["wmts", "https://wmts.example/wmts?tilematrixset=g", "missingWmtsParams"],
  ])("checks a %s layer at %j", (type, url, problem) => {
    expect(checkLayerUrl(type, url)).toBe(problem);
  });

  it("reports an unknown type", () => {
    /** A type read from untyped data. */
    const type = "tiles";

    expect(checkLayerUrl(type as GeoMapLayerKind, "https://x.example")).toBe(
      "unknownType"
    );
  });

  it("has a message for every problem", () => {
    expect(defaultLayerUrlProblemMessages).toEqual({
      required: "Required",
      missingTileParams: "Must contain {z}, {x} and {y}",
      missingWmsLayers: "Must have a 'layers' query parameter",
      missingWmtsParams:
        "Must have 'layer' and 'tilematrixset' query parameters",
      unknownType: "Choose a type",
    });
  });
});

describe("parseLayerUrl", () => {
  it("returns undefined for an invalid URL", () => {
    expect(parseLayerUrl("raster", "https://tile.example/a.png")).toBe(
      undefined
    );
    expect(parseLayerUrl("wms", "")).toBe(undefined);
  });

  it("reads a raster layer with {s} subdomains", () => {
    expect(parseLayerUrl("raster", osmLayerSource.url)).toEqual({
      kind: "raster",
      url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      subdomains: "abc",
    });
  });

  it("reads a raster layer without subdomains, trimmed", () => {
    expect(
      parseLayerUrl("raster", "  https://tile.example/{z}/{x}/{y}.png?key=1 ")
    ).toEqual({
      kind: "raster",
      url: "https://tile.example/{z}/{x}/{y}.png?key=1",
      subdomains: undefined,
    });
  });

  it("reads a vector layer", () => {
    expect(parseLayerUrl("vector", " https://x.example/a.pmtiles ")).toEqual({
      kind: "vector",
      url: "https://x.example/a.pmtiles",
    });
  });

  it("moves WMS parameters into props and keeps the others in the URL", () => {
    expect(
      parseLayerUrl(
        "wms",
        "https://wms.example/ows?map=main&SERVICE=WMS&REQUEST=GetMap&LAYERS=roads,rivers&Styles=dark&FORMAT=image%2Fjpeg&TRANSPARENT=TRUE&VERSION=1.3.0&CRS=EPSG:3857&BBOX=0,0,1,1&WIDTH=256&HEIGHT=256&token=abc"
      )
    ).toEqual({
      kind: "wms",
      url: "https://wms.example/ows?map=main&token=abc",
      layers: "roads,rivers",
      styles: "dark",
      format: "image/jpeg",
      transparent: true,
      version: "1.3.0",
    });
  });

  it("leaves unset WMS parameters to the component's defaults", () => {
    expect(parseLayerUrl("wms", "https://wms.example/ows?layers=a")).toEqual({
      kind: "wms",
      url: "https://wms.example/ows",
      layers: "a",
      styles: undefined,
      format: undefined,
      transparent: undefined,
      version: undefined,
    });
  });

  it("reads transparent=false", () => {
    expect(
      parseLayerUrl("wms", "https://wms.example/ows?layers=a&transparent=false")
    ).toMatchObject({ transparent: false });
  });

  it("percent-decodes parameters, keeping invalid encoding as it is", () => {
    expect(
      parseLayerUrl("wms", "https://wms.example/ows?layers=a%3Ab&styles=%E0%A4")
    ).toMatchObject({ layers: "a:b", styles: "%E0%A4" });
  });

  it("reads '+' in a value as a space", () => {
    expect(
      parseLayerUrl("wms", "https://wms.example/ows?layers=my+layer")
    ).toMatchObject({ layers: "my layer" });
  });

  it("leaves out the URL's fragment", () => {
    expect(
      parseLayerUrl("wms", "https://wms.example/ows?layers=roads&a=b#top")
    ).toMatchObject({ layers: "roads", url: "https://wms.example/ows?a=b" });
  });

  it("keeps a value that contains '='", () => {
    expect(
      parseLayerUrl("wms", "https://wms.example/ows?layers=a&sig=x=y")
    ).toMatchObject({ url: "https://wms.example/ows?sig=x=y" });
  });

  it("reads a KVP WMTS layer", () => {
    expect(
      parseLayerUrl(
        "wmts",
        "https://wmts.example/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=roads&STYLE=default&FORMAT=image/png&TILEMATRIXSET=GoogleMapsCompatible&TILEMATRIX=3&TILEROW=1&TILECOL=2&apikey=k"
      )
    ).toEqual({
      kind: "wmts",
      url: "https://wmts.example/wmts?apikey=k",
      layer: "roads",
      tileMatrixSet: "GoogleMapsCompatible",
      style: "default",
      format: "image/png",
      requestEncoding: "KVP",
    });
  });

  it("reads a REST WMTS template without escaping its placeholders", () => {
    expect(
      parseLayerUrl(
        "wmts",
        "https://wmts.example/{Layer}/{Style}/{TileMatrixSet}/{TileMatrix}/{TileRow}/{TileCol}.png?layer=roads&tilematrixset=g"
      )
    ).toEqual({
      kind: "wmts",
      url: "https://wmts.example/{Layer}/{Style}/{TileMatrixSet}/{TileMatrix}/{TileRow}/{TileCol}.png",
      layer: "roads",
      tileMatrixSet: "g",
      style: undefined,
      format: undefined,
      requestEncoding: "REST",
    });
  });

  it("returns undefined for an unknown type", () => {
    /** A type read from untyped data. */
    const type = "tiles";

    expect(parseLayerUrl(type as GeoMapLayerKind, "https://x.example")).toBe(
      undefined
    );
  });
});

describe("layerSourceTitle", () => {
  it.each<[GeoMapLayerKind, string, string]>([
    ["raster", osmLayerSource.url, "Raster \u00B7 tile.openstreetmap.org"],
    ["vector", "https://x.example/a.pmtiles", "Vector \u00B7 x.example"],
    [
      "wms",
      " https://wms.example:8080/ows?layers=a",
      "WMS \u00B7 wms.example:8080 \u00B7 a",
    ],
    [
      "wmts",
      "HTTP://WMTS.example?layer=a",
      "WMTS \u00B7 WMTS.example \u00B7 a",
    ],
    [
      "raster",
      "https://user:token@tiles.example/{z}/{x}/{y}.png",
      "Raster \u00B7 tiles.example",
    ],
    ["raster", "/tiles/{z}/{x}/{y}.png", "Raster"],
  ])("names a %s layer at %j", (type, url, title) => {
    expect(layerSourceTitle({ type, url })).toBe(title);
  });

  it("uses the given type labels", () => {
    expect(
      layerSourceTitle(
        { type: "wms", url: "https://wms.example" },
        {
          raster: "Raster",
          vector: "Vecteur",
          wms: "Service WMS",
          wmts: "WMTS",
        }
      )
    ).toBe("Service WMS \u00B7 wms.example");
  });

  it("falls back to 'Map' for an unknown type", () => {
    /** A type read from untyped data. */
    const type = "tiles";

    expect(
      layerSourceTitle({
        type: type as GeoMapLayerKind,
        url: "https://x.example",
      })
    ).toBe("Map \u00B7 x.example");
  });
});

describe("hashLayerSource", () => {
  it("is stable and base 36", () => {
    /** The hash of the OpenStreetMap source. */
    const hash = hashLayerSource(osmLayerSource);

    expect(hash).toMatch(/^[0-9a-z]+$/);
    expect(hashLayerSource({ ...osmLayerSource })).toBe(hash);
    expect(hashLayerSource({ type: "raster", url: "" })).toBe(
      hashLayerSource({ type: "raster", url: "" })
    );
  });

  it("ignores the title, attribution and surrounding whitespace", () => {
    expect(
      hashLayerSource({
        ...osmLayerSource,
        url: ` ${osmLayerSource.url} `,
        title: "Streets",
        attribution: "\u00A9",
      })
    ).toBe(hashLayerSource(osmLayerSource));
  });

  it("differs by type and URL", () => {
    /** The hash of the OpenStreetMap source. */
    const hash = hashLayerSource(osmLayerSource);

    expect(hashLayerSource({ ...osmLayerSource, type: "vector" })).not.toBe(
      hash
    );
    expect(
      hashLayerSource({ ...osmLayerSource, url: `${osmLayerSource.url}?a` })
    ).not.toBe(hash);
  });

  it("matches a known value", () => {
    expect(hashLayerSource({ type: "raster", url: "a" })).toBe("5gp41n");
  });
});
