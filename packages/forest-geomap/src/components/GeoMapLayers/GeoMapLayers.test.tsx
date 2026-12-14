import { createTheme } from "@mui/material/styles";
import { TileLayer } from "leaflet";
import { afterEach, describe, expect, expectTypeOf, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderMap,
  RenderMapOptions,
  screen,
  waitFor,
} from "../../../tests/utils/render";
import {
  GeoMapLayerSource,
  hashLayerSource,
  osmAttribution,
  osmLayerSource,
} from "../../utils/geoMapLayerUrl";
import type GeoMapVectorLayer from "../GeoMapVectorLayer";
import GeoMapLayers, {
  GeoMapLayersProps,
  GeoMapLayersSlots,
  GeoMapLayersVectorSlotProps,
} from "./GeoMapLayers";

/** A raster layer. */
const topo: GeoMapLayerSource = {
  type: "raster",
  url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
};

/** A WMS layer. */
const wms: GeoMapLayerSource = {
  type: "wms",
  url: "https://wms.example/ows?LAYERS=roads&TRANSPARENT=true",
  title: "Roads",
  attribution: "\u00A9 Roads",
};

/** A vector layer. */
const vector: GeoMapLayerSource = {
  type: "vector",
  url: "https://tiles.example/map.pmtiles",
};

/**
 * Renders `GeoMapLayers` in a map.
 *
 * @param props - Its props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result.
 */
function renderLayers(
  props: GeoMapLayersProps = {},
  options: RenderMapOptions = {}
) {
  return renderMap(<GeoMapLayers {...props} />, options);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("GeoMapLayers", () => {
  it.each<[string, GeoMapLayerSource[] | undefined]>([
    ["no layers", undefined],
    ["an empty list", []],
  ])(
    "shows OpenStreetMap for %s, without a layer control",
    async (_, layers) => {
      /** The rendered map. */
      const { geoMap } = renderLayers({ layers });

      await waitFor(() => expect(geoMap().layers).toHaveLength(1));
      expect(geoMap().layers[0]).toMatchObject({
        name: `map-${hashLayerSource(osmLayerSource)}`,
        title: "Raster \u00B7 tile.openstreetmap.org",
        kind: "raster",
        base: true,
      });
      /** The Leaflet layer. */
      const layer = geoMap().layers[0].layer;
      if (!(layer instanceof TileLayer)) throw new Error("Not a tile layer");
      expect(layer.options).toMatchObject({
        attribution: osmAttribution,
        subdomains: ["a", "b", "c"],
      });
      expect(screen.queryByRole("button", { name: "Layers" })).toBeNull();
    }
  );

  it("shows several layers with their titles and a layer control", async () => {
    /** The rendered map. */
    const { geoMap } = renderLayers({ layers: [topo, wms], namePrefix: "app" });

    await waitFor(() => expect(geoMap().layers).toHaveLength(2));
    expect(
      geoMap().layers.map(({ name, title, kind }) => ({ name, title, kind }))
    ).toEqual([
      {
        name: `app-${hashLayerSource(topo)}`,
        title: "Raster \u00B7 tile.opentopomap.org",
        kind: "raster",
      },
      { name: `app-${hashLayerSource(wms)}`, title: "Roads", kind: "wms" },
    ]);
    /** The WMS Leaflet layer. */
    const layer = geoMap().layers[1].layer;
    if (!(layer instanceof TileLayer.WMS)) throw new Error("Not a WMS layer");
    expect(layer.options).toMatchObject({ attribution: "\u00A9 Roads" });
    expect(layer.wmsParams).toMatchObject({
      layers: "roads",
      transparent: true,
    });
    expect(
      await screen.findByRole("button", { name: "Layers" })
    ).toBeInTheDocument();
  });

  it("numbers a title an earlier layer already has", async () => {
    /** The rendered map. */
    const { geoMap } = renderLayers({
      layers: [topo, { type: "raster", url: `${topo.url}?style=dark` }],
    });

    await waitFor(() => expect(geoMap().layers).toHaveLength(2));
    expect(geoMap().layers.map(({ title }) => title)).toEqual([
      "Raster \u00B7 tile.opentopomap.org",
      "Raster \u00B7 tile.opentopomap.org (2)",
    ]);
  });

  it("shows a WMTS layer", async () => {
    /** The rendered map. */
    const { geoMap } = renderLayers({
      layers: [
        {
          type: "wmts",
          url: "https://wmts.example/wmts?layer=roads&tilematrixset=g",
        },
      ],
    });

    await waitFor(() => expect(geoMap().layers).toHaveLength(1));
    expect(geoMap().layers[0]).toMatchObject({
      kind: "wmts",
      title: "WMTS \u00B7 wmts.example \u00B7 roads",
    });
  });

  it("gives OpenStreetMap's attribution only to its own hosts", async () => {
    /** The rendered map. */
    const { geoMap } = renderLayers({
      layers: [
        {
          type: "raster",
          url: "https://tile.example/{z}/{x}/{y}.png?ref=openstreetmap.org",
        },
      ],
    });

    await waitFor(() => expect(geoMap().layers).toHaveLength(1));
    /** The Leaflet layer. */
    const layer = geoMap().layers[0].layer;
    if (!(layer instanceof TileLayer)) throw new Error("Not a tile layer");
    expect(layer.options.attribution).not.toBe(osmAttribution);
  });

  it("skips invalid and repeated layers", async () => {
    /** The rendered map. */
    const { geoMap } = renderLayers({
      layers: [
        { type: "raster", url: "https://tile.example/no-placeholders.png" },
        { type: "wms", url: "https://wms.example/ows" },
        topo,
        { ...topo, url: ` ${topo.url}` },
      ],
    });

    await waitFor(() => expect(geoMap().layers).toHaveLength(1));
    expect(geoMap().layers[0].name).toBe(`map-${hashLayerSource(topo)}`);
    expect(screen.queryByRole("button", { name: "Layers" })).toBeNull();
  });

  it("leaves out the layer control with hideLayerControl", async () => {
    /** The rendered map. */
    const { geoMap } = renderLayers({
      layers: [topo, wms],
      hideLayerControl: true,
    });

    await waitFor(() => expect(geoMap().layers).toHaveLength(2));
    expect(screen.queryByRole("button", { name: "Layers" })).toBeNull();
  });

  it("passes the offline strategy to every layer", async () => {
    /** The rendered map. */
    const { geoMap } = renderLayers({
      layers: [topo, wms],
      offline: "cache-first",
    });

    await waitFor(() => expect(geoMap().layers).toHaveLength(2));
    expect(geoMap().layers.every((entry) => entry.offline)).toBe(true);
  });

  it("titles layers with the given type labels", async () => {
    /** The rendered map. */
    const { geoMap } = renderLayers({
      layers: [topo],
      typeLabels: { raster: "Tuiles", vector: "V", wms: "W", wmts: "T" },
    });

    await waitFor(() =>
      expect(geoMap().layers[0]?.title).toBe(
        "Tuiles \u00B7 tile.opentopomap.org"
      )
    );
  });

  it("skips vector layers without a vector slot, with a warning", async () => {
    /** The console warning spy. */
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    /** The rendered map. */
    const { geoMap } = renderLayers({ layers: [vector, topo] });

    await waitFor(() => expect(geoMap().layers).toHaveLength(1));
    expect(geoMap().layers[0].kind).toBe("raster");
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("slots.vector"));
  });

  it("renders vector layers with the vector slot", () => {
    /** The stub vector layer. */
    const Vector = vi.fn<(props: GeoMapLayersVectorSlotProps) => null>(
      () => null
    );

    renderLayers({ layers: [vector], slots: { vector: Vector } });

    expect(Vector).toHaveBeenCalledWith(
      expect.objectContaining({
        name: `map-${hashLayerSource(vector)}`,
        title: "Vector \u00B7 tiles.example",
        url: vector.url,
      }),
      undefined
    );
  });

  it("takes GeoMapVectorLayer as the vector slot", () => {
    expectTypeOf<typeof GeoMapVectorLayer>().toExtend<
      NonNullable<GeoMapLayersSlots["vector"]>
    >();
  });

  it("reads default props from the theme", async () => {
    /** The rendered map. */
    const { geoMap } = renderLayers(
      { layers: [topo, wms] },
      {
        theme: createTheme({
          components: {
            ForestGeoMapLayers: {
              defaultProps: { namePrefix: "themed", hideLayerControl: true },
            },
          },
        }),
      }
    );

    await waitFor(() => expect(geoMap().layers).toHaveLength(2));
    expect(geoMap().layers[0].name).toBe(`themed-${hashLayerSource(topo)}`);
    expect(screen.queryByRole("button", { name: "Layers" })).toBeNull();
  });
});

describe("GeoMapLayers accessibility", () => {
  it("has no violations with one layer", async () => {
    /** The rendered map. */
    const { geoMap } = renderLayers();

    await waitFor(() => expect(geoMap().layers).toHaveLength(1));
    await expectNoA11yViolations();
  });

  it("has no violations with a layer control", async () => {
    renderLayers({ layers: [topo, wms] });

    await screen.findByRole("button", { name: "Layers" });
    await expectNoA11yViolations();
  });
});
