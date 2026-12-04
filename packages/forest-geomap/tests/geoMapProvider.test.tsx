import {
  LatLngBounds,
  latLngBounds,
  LatLngBoundsExpression,
  Map as LeafletMap,
} from "leaflet";
import { ReactNode, useEffect } from "react";
import { describe, expect, it, vi } from "vitest";

import GeoMap from "../src/components/GeoMap";
import GeoMapCircle from "../src/components/GeoMapCircle";
import GeoMapRasterLayer from "../src/components/GeoMapRasterLayer";
import { GeoMapContextValue } from "../src/contexts/geoMapContext";
import useGeoMap from "../src/hooks/useGeoMap";
import GeoMapProvider, {
  GeoMapProviderProps,
} from "../src/providers/GeoMapProvider";
import { act, renderWithProviders, waitFor } from "./utils/render";

/**
 * Reports the map state after every render.
 *
 * @param props - The callback.
 * @param props.onRender - Receives the map state.
 * @returns Nothing.
 */
function Probe(props: { onRender: (context: GeoMapContextValue) => void }) {
  /** The map state. */
  const context = useGeoMap();
  /** The callback. */
  const { onRender } = props;
  useEffect(() => {
    onRender(context);
  });
  return null;
}

/**
 * Renders a provider with a map inside it, and a probe outside the map.
 *
 * @param children - The map's children.
 * @param props - Provider props.
 * @returns The render result, `geoMap()` to read the state, and `update` to
 * render again with new children and props.
 */
async function renderProvider(
  children: ReactNode = null,
  props: GeoMapProviderProps = {}
) {
  /** The latest map state. */
  let latest: GeoMapContextValue | null = null;

  /**
   * Builds the tree.
   *
   * @param nextChildren - The map's children.
   * @param nextProps - Provider props.
   * @returns The tree.
   */
  const tree = (nextChildren: ReactNode, nextProps: GeoMapProviderProps) => (
    <GeoMapProvider {...nextProps}>
      <GeoMap center={[51.5, -0.12]} zoom={10}>
        {nextChildren}
      </GeoMap>
      <Probe onRender={(context) => (latest = context)} />
    </GeoMapProvider>
  );
  /** The render result. */
  const result = renderWithProviders(tree(children, props));

  /**
   * Reads the map state.
   *
   * @returns The latest context value.
   */
  const geoMap = () => {
    if (!latest) throw new Error("The provider has not rendered");
    return latest;
  };
  await waitFor(() => expect(geoMap().map).not.toBeNull());

  /**
   * Renders again.
   *
   * @param nextChildren - The map's children.
   * @param nextProps - Provider props.
   */
  const update = (
    nextChildren: ReactNode,
    nextProps: GeoMapProviderProps = props
  ) => result.rerender(tree(nextChildren, nextProps));

  /**
   * Returns the map.
   *
   * @returns The Leaflet map.
   */
  const map = (): LeafletMap => {
    /** The map. */
    const current = geoMap().map;
    if (!current) throw new Error("No map");
    return current;
  };

  /**
   * Returns whether a registered layer is on the map.
   *
   * @param name - Layer name.
   * @returns `true` if it is shown.
   */
  const shown = (name: string) => {
    /** The layer's entry. */
    const entry = geoMap().layers.find((layer) => layer.name === name);
    if (!entry) throw new Error(`No layer named ${name}`);
    return map().hasLayer(entry.layer);
  };

  return { ...result, geoMap, update, map, shown };
}

/**
 * Returns bounds around a device at 10° N, 10° E.
 *
 * @returns The bounds.
 */
const deviceBounds = () => latLngBounds([10, 10], [10, 10]);

/**
 * Returns no bounds, as a device without a position does.
 *
 * @returns `null`.
 */
const noBounds = () => null;

/**
 * Checks that `fitBounds` was given bounds rather than positions.
 *
 * @param bounds - The first argument of `fitBounds`.
 * @returns The bounds.
 */
function asBounds(bounds: LatLngBoundsExpression) {
  if (!(bounds instanceof LatLngBounds)) throw new Error("Not bounds");
  return bounds;
}

/** Two base layers and an overlay. */
const layers = (
  <>
    <GeoMapRasterLayer name="streets" url="https://s/{z}/{x}/{y}.png" />
    <GeoMapRasterLayer name="satellite" url="https://a/{z}/{x}/{y}.png" />
    <GeoMapRasterLayer
      base={false}
      defaultVisible={false}
      name="roads"
      url="https://r/{z}/{x}/{y}.png"
    />
  </>
);

describe("GeoMapProvider", () => {
  it("shares the map with components outside it", async () => {
    /** The rendered provider. */
    const { geoMap } = await renderProvider();

    expect(geoMap().map).toBeInstanceOf(LeafletMap);
  });

  describe("layers", () => {
    it("lists layers in mount order and shows the first base layer", async () => {
      /** The rendered provider. */
      const { geoMap, shown } = await renderProvider(layers);

      expect(geoMap().layers.map(({ name }) => name)).toEqual([
        "streets",
        "satellite",
        "roads",
      ]);
      expect(geoMap().baseLayer).toBe("streets");
      expect(shown("streets")).toBe(true);
      expect(shown("satellite")).toBe(false);
      expect(shown("roads")).toBe(false);
    });

    it("starts on the default base layer", async () => {
      /** The rendered provider. */
      const { geoMap, shown } = await renderProvider(layers, {
        defaultBaseLayer: "satellite",
      });

      expect(geoMap().baseLayer).toBe("satellite");
      expect(shown("satellite")).toBe(true);
      expect(shown("streets")).toBe(false);
    });

    it("switches the base layer and reports it", async () => {
      /** Base layer callback. */
      const onBaseLayerChange = vi.fn();
      /** The rendered provider. */
      const { geoMap, shown } = await renderProvider(layers, {
        onBaseLayerChange,
      });

      act(() => geoMap().setBaseLayer("satellite"));

      expect(onBaseLayerChange).toHaveBeenCalledExactlyOnceWith("satellite");
      expect(geoMap().baseLayer).toBe("satellite");
      await waitFor(() => expect(shown("satellite")).toBe(true));
      expect(shown("streets")).toBe(false);
    });

    it("follows a controlled base layer", async () => {
      /** The rendered provider. */
      const { geoMap, update, shown } = await renderProvider(layers, {
        baseLayer: "streets",
      });

      act(() => geoMap().setBaseLayer("satellite"));
      expect(geoMap().baseLayer).toBe("streets");

      update(layers, { baseLayer: "satellite" });
      await waitFor(() => expect(shown("satellite")).toBe(true));
    });

    it("falls back to the first base layer when the chosen one isn't registered", async () => {
      /** The rendered provider. */
      const { geoMap } = await renderProvider(layers, {
        defaultBaseLayer: "terrain",
      });

      expect(geoMap().baseLayer).toBe("streets");
    });

    it("has no base layer without base layers", async () => {
      expect((await renderProvider()).geoMap().baseLayer).toBeNull();
    });

    it("shows and hides overlays", async () => {
      /** The rendered provider. */
      const { geoMap, shown } = await renderProvider(layers);

      act(() =>
        geoMap()
          .layers.find(({ name }) => name === "roads")
          ?.setVisible(true)
      );

      await waitFor(() => expect(shown("roads")).toBe(true));
      expect(shown("streets")).toBe(true);
    });

    it("removes an unmounted layer from the map and the list", async () => {
      /** The rendered provider. */
      const { geoMap, update, map } = await renderProvider(layers);
      /** The satellite layer. */
      const satellite = geoMap().layers[1].layer;
      act(() => geoMap().setBaseLayer("satellite"));
      await waitFor(() => expect(map().hasLayer(satellite)).toBe(true));

      update(
        <GeoMapRasterLayer name="streets" url="https://s/{z}/{x}/{y}.png" />
      );

      await waitFor(() =>
        expect(geoMap().layers.map(({ name }) => name)).toEqual(["streets"])
      );
      expect(map().hasLayer(satellite)).toBe(false);
      expect(geoMap().baseLayer).toBe("streets");
    });

    it("warns about duplicate names and keeps only the later layer", async () => {
      /** Captures the warning. */
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      /** The rendered provider. */
      const { geoMap, map } = await renderProvider(
        <>
          <GeoMapRasterLayer name="streets" url="https://first/{z}.png" />
          <GeoMapRasterLayer name="streets" url="https://second/{z}.png" />
        </>
      );

      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('more than one layer is named "streets"')
      );
      expect(geoMap().layers).toHaveLength(1);
      /** Tile layers on the map. */
      const onMap: string[] = [];
      map().eachLayer((layer) => {
        if ("_url" in layer) onMap.push(String(layer._url));
      });
      expect(onMap).toEqual(["https://second/{z}.png"]);
    });
  });

  describe.each([
    ["focus", "setFocus", "defaultFocus", "onFocusChange", "device-1"],
    [
      "drawMode",
      "setDrawMode",
      "defaultDrawMode",
      "onDrawModeChange",
      "circle",
    ],
  ] as const)("%s", (state, setter, defaultProp, callback, value) => {
    it("starts empty, or on its default", async () => {
      expect((await renderProvider()).geoMap()[state]).toBeNull();
      expect(
        (await renderProvider(null, { [defaultProp]: value })).geoMap()[state]
      ).toBe(value);
    });

    it("changes and reports the change", async () => {
      /** Change callback. */
      const onChange = vi.fn();
      /** The rendered provider. */
      const { geoMap } = await renderProvider(null, { [callback]: onChange });

      act(() => geoMap()[setter](value as never));

      expect(geoMap()[state]).toBe(value);
      expect(onChange).toHaveBeenCalledExactlyOnceWith(value);

      act(() => geoMap()[setter](null));
      expect(geoMap()[state]).toBeNull();
    });

    it("follows its controlled prop", async () => {
      /** The rendered provider. */
      const { geoMap } = await renderProvider(null, { [state]: null });

      act(() => geoMap()[setter](value as never));

      expect(geoMap()[state]).toBeNull();
    });
  });

  it("keeps its setters when the change callbacks are inline", async () => {
    /** The rendered provider. */
    const { geoMap, update } = await renderProvider(null, {
      onBaseLayerChange: vi.fn(),
    });
    /** The first state. */
    const first = geoMap();

    update(null, { onBaseLayerChange: vi.fn() });

    expect(geoMap()).toBe(first);
  });

  describe("fitFeatures", () => {
    it("returns false when nothing is registered", async () => {
      expect((await renderProvider()).geoMap().fitFeatures()).toBe(false);
    });

    it("fits the shapes into view with padding and a zoom limit", async () => {
      /** The rendered provider. */
      const { geoMap, map } = await renderProvider(
        <>
          <GeoMapCircle center={[51.5, -0.12]} radius={1000} />
          <GeoMapCircle center={[52.2, 0.12]} radius={1000} />
          <GeoMapCircle center={[0, 0]} hidden radius={1000} />
        </>
      );
      /** Fits the view. */
      const fitBounds = vi.spyOn(map(), "fitBounds");

      expect(geoMap().fitFeatures()).toBe(true);

      /** The fitted bounds. */
      const [bounds, options] = fitBounds.mock.calls[0];
      expect(asBounds(bounds).getSouth()).toBeCloseTo(51.49, 2);
      expect(asBounds(bounds).getNorth()).toBeCloseTo(52.21, 2);
      expect(options).toEqual({ padding: [20, 20], maxZoom: 16 });

      geoMap().fitFeatures({ padding: 5, maxZoom: 12 });
      expect(fitBounds.mock.calls[1][1]).toEqual({
        padding: [5, 5],
        maxZoom: 12,
      });
    });

    it("fits only the given kinds", async () => {
      /** The rendered provider. */
      const { geoMap, map } = await renderProvider(
        <GeoMapCircle center={[51.5, -0.12]} radius={1000} />
      );
      vi.spyOn(map(), "fitBounds");
      geoMap().registerFeature({
        id: "device-1",
        kind: "device",
        getBounds: deviceBounds,
      });

      expect(geoMap().fitFeatures({ kinds: ["device"] })).toBe(true);
      expect(
        asBounds(vi.mocked(map().fitBounds).mock.calls[0][0]).getCenter()
      ).toEqual({ lat: 10, lng: 10 });

      expect(geoMap().fitFeatures({ kinds: [] })).toBe(false);
    });

    it("skips features without bounds", async () => {
      /** The rendered provider. */
      const { geoMap } = await renderProvider();
      geoMap().registerFeature({
        id: "nowhere",
        kind: "device",
        getBounds: noBounds,
      });

      expect(geoMap().fitFeatures()).toBe(false);
    });

    it("forgets an unregistered feature", async () => {
      /** The rendered provider. */
      const { geoMap } = await renderProvider();
      /** Unregisters the feature. */
      const unregister = geoMap().registerFeature({
        id: "device-1",
        kind: "device",
        getBounds: deviceBounds,
      });

      unregister();

      expect(geoMap().fitFeatures()).toBe(false);
    });
  });

  describe("selected vertex", () => {
    /**
     * Renders a provider with a shape whose vertices can be deleted, and
     * selects its third vertex.
     *
     * @returns The rendered provider and the delete mock.
     */
    async function renderSelected() {
      /** Deletes a vertex. */
      const deleteVertex = vi.fn();
      /** The rendered provider. */
      const rendered = await renderProvider();
      rendered.geoMap().registerFeature({
        id: "zone",
        kind: "shape",
        getBounds: noBounds,
        deleteVertex,
      });
      act(() =>
        rendered.geoMap().setSelectedVertex({ shape: "zone", index: 2 })
      );
      return { ...rendered, deleteVertex };
    }

    it("deletes the selected vertex through its shape", async () => {
      /** The rendered provider. */
      const { geoMap, deleteVertex } = await renderSelected();
      expect(geoMap().selectedVertex).toEqual({ shape: "zone", index: 2 });

      act(() => geoMap().deleteSelectedVertex());

      expect(deleteVertex).toHaveBeenCalledExactlyOnceWith(2);
      expect(geoMap().selectedVertex).toBeNull();
    });

    it.each(["Delete", "Backspace"])(
      "deletes the selected vertex with %s",
      async (key) => {
        /** The rendered provider. */
        const { geoMap, map, deleteVertex } = await renderSelected();

        act(() => {
          map().fire("keydown", {
            originalEvent: new KeyboardEvent("keydown", { key }),
          });
        });

        expect(deleteVertex).toHaveBeenCalledExactlyOnceWith(2);
        expect(geoMap().selectedVertex).toBeNull();
      }
    );

    it.each([
      [
        "Escape",
        { originalEvent: new KeyboardEvent("keydown", { key: "Escape" }) },
        "keydown",
      ],
      ["a map click", {}, "click"],
    ])("clears the selection on %s", async (_name, data, type) => {
      /** The rendered provider. */
      const { geoMap, map, deleteVertex } = await renderSelected();

      act(() => {
        map().fire(type, data);
      });

      expect(geoMap().selectedVertex).toBeNull();
      expect(deleteVertex).not.toHaveBeenCalled();
    });

    it("ignores other keys", async () => {
      /** The rendered provider. */
      const { geoMap, map } = await renderSelected();

      act(() => {
        map().fire("keydown", {
          originalEvent: new KeyboardEvent("keydown", { key: "a" }),
        });
      });

      expect(geoMap().selectedVertex).toEqual({ shape: "zone", index: 2 });
    });

    it("does nothing when no vertex is selected", async () => {
      /** The rendered provider. */
      const { geoMap } = await renderProvider();

      expect(() => act(() => geoMap().deleteSelectedVertex())).not.toThrow();
    });
  });
});
