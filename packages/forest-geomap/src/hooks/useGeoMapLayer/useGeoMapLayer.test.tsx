import { Layer, layerGroup, tileLayer } from "leaflet";
import { describe, expect, it, vi } from "vitest";

import { mockGeoMapContext } from "../../../tests/utils/context";
import { act, renderHook } from "../../../tests/utils/render";
import {
  GeoMapContextValue,
  GeoMapLayerEntry,
} from "../../contexts/geoMapContext";
import { GeoMapOfflineSource } from "../../utils/geoMapTiles";
import useGeoMapLayer, { GeoMapLayerProps } from "./useGeoMapLayer";

/** Props of the rendered hook. */
interface HookProps {
  /** The Leaflet layer. */
  layer: Layer;
  /** The layer component's props. */
  props: GeoMapLayerProps;
}

/**
 * Renders the hook in a map context whose layer registration is a mock.
 *
 * @param initialProps - The layer and its props.
 * @param offline - The layer's offline source.
 * @returns The rendered hook, the registration mock and its cleanup mock.
 */
function renderLayer(initialProps: HookProps, offline?: GeoMapOfflineSource) {
  /** Undoes a registration. */
  const unregister = vi.fn();
  /** Registers a layer. */
  const registerLayer = vi.fn<GeoMapContextValue["registerLayer"]>(
    () => unregister
  );
  /** Provides a map state with the mock registration. */
  const { wrapper } = mockGeoMapContext({ registerLayer });
  /** The rendered hook. */
  const hook = renderHook(
    ({ layer, props }: HookProps) =>
      useGeoMapLayer(layer, "raster", props, offline),
    { initialProps, wrapper }
  );

  /**
   * Returns the latest registered entry.
   *
   * @returns The entry.
   */
  const entry = (): GeoMapLayerEntry => {
    /** The latest call. */
    const call = registerLayer.mock.lastCall;
    if (!call) throw new Error("No layer registered");
    return call[0];
  };

  return { ...hook, registerLayer, unregister, entry };
}

describe("useGeoMapLayer", () => {
  it("registers a visible base layer, titled by its name", () => {
    /** The Leaflet layer. */
    const layer = tileLayer("https://t/{z}/{x}/{y}.png");
    /** The offline source. */
    const offline: GeoMapOfflineSource = {
      tileSize: 256,
      zoomOffset: 0,
      minZoom: 0,
      maxZoom: 18,
      getTileUrl: vi.fn(),
    };

    /** The rendered hook. */
    const { registerLayer, entry } = renderLayer(
      { layer, props: { name: "osm" } },
      offline
    );

    expect(registerLayer).toHaveBeenCalledOnce();
    expect(entry()).toMatchObject({
      name: "osm",
      title: "osm",
      kind: "raster",
      base: true,
      visible: true,
      layer,
      offline,
    });
  });

  it("uses the given title and base setting", () => {
    expect(
      renderLayer({
        layer: tileLayer(""),
        props: { name: "roads", title: "Roads", base: false },
      }).entry()
    ).toMatchObject({ title: "Roads", base: false });
  });

  it("numbers layers in mount order", () => {
    /** The first layer's order. */
    const first = renderLayer({
      layer: tileLayer(""),
      props: { name: "a" },
    }).entry().order;
    /** The second layer's order. */
    const second = renderLayer({
      layer: tileLayer(""),
      props: { name: "b" },
    }).entry().order;

    expect(second).toBeGreaterThan(first);
  });

  it("keeps its order across renders", () => {
    /** The rendered hook. */
    const { entry, rerender } = renderLayer({
      layer: tileLayer(""),
      props: { name: "a" },
    });
    /** The first order. */
    const order = entry().order;

    rerender({ layer: tileLayer(""), props: { name: "a" } });

    expect(entry().order).toBe(order);
  });

  it("shows and hides an uncontrolled overlay", () => {
    /** Visibility callback. */
    const onVisibleChange = vi.fn();
    /** The rendered hook. */
    const { entry } = renderLayer({
      layer: tileLayer(""),
      props: {
        name: "roads",
        base: false,
        defaultVisible: false,
        onVisibleChange,
      },
    });
    expect(entry().visible).toBe(false);

    act(() => entry().setVisible(true));

    expect(entry().visible).toBe(true);
    expect(onVisibleChange).toHaveBeenCalledExactlyOnceWith(true);
  });

  it("leaves a controlled overlay to its visible prop", () => {
    /** Visibility callback. */
    const onVisibleChange = vi.fn();
    /** The layer. */
    const layer = tileLayer("");
    /** The rendered hook. */
    const { entry, rerender } = renderLayer({
      layer,
      props: { name: "roads", base: false, visible: true, onVisibleChange },
    });

    act(() => entry().setVisible(false));
    expect(onVisibleChange).toHaveBeenCalledExactlyOnceWith(false);
    expect(entry().visible).toBe(true);

    rerender({
      layer,
      props: { name: "roads", base: false, visible: false, onVisibleChange },
    });
    expect(entry().visible).toBe(false);
  });

  it("doesn't register again when only an inline callback changes", () => {
    /** The layer. */
    const layer = tileLayer("");
    /** The rendered hook. */
    const { registerLayer, entry, rerender } = renderLayer({
      layer,
      props: { name: "roads", onVisibleChange: vi.fn() },
    });
    /** The first visibility setter. */
    const setVisible = entry().setVisible;

    rerender({ layer, props: { name: "roads", onVisibleChange: vi.fn() } });

    expect(registerLayer).toHaveBeenCalledOnce();
    expect(entry().setVisible).toBe(setVisible);
  });

  it("unregisters and removes the layer on unmount", () => {
    /** The layer. */
    const layer = tileLayer("");
    /** Removes the layer from its map. */
    const remove = vi.spyOn(layer, "remove");
    /** The rendered hook. */
    const { unregister, unmount } = renderLayer({
      layer,
      props: { name: "osm" },
    });

    unmount();

    expect(unregister).toHaveBeenCalledOnce();
    expect(remove).toHaveBeenCalledOnce();
  });

  it("swaps a replaced layer", () => {
    /** The first layer. */
    const first = tileLayer("");
    /** The replacement. */
    const second = tileLayer("");
    /** Removes the first layer from its map. */
    const remove = vi.spyOn(first, "remove");
    /** The rendered hook. */
    const { unregister, entry, rerender } = renderLayer({
      layer: first,
      props: { name: "osm" },
    });

    rerender({ layer: second, props: { name: "osm" } });

    expect(unregister).toHaveBeenCalledOnce();
    expect(remove).toHaveBeenCalledOnce();
    expect(entry().layer).toBe(second);
  });

  it.each([
    ["a base layer", true, 1],
    ["an overlay", false, 10],
  ])("gives %s full opacity and a z-index of %s", (_name, base, zIndex) => {
    /** The layer. */
    const layer = tileLayer("");

    renderLayer({ layer, props: { name: "osm", base } });

    expect(layer.options).toMatchObject({ opacity: 1, zIndex });
  });

  it("applies opacity and z-index changes without registering again", () => {
    /** The layer. */
    const layer = tileLayer("");
    /** The rendered hook. */
    const { registerLayer, rerender } = renderLayer({
      layer,
      props: { name: "osm", opacity: 0.5, zIndex: 3 },
    });
    expect(layer.options).toMatchObject({ opacity: 0.5, zIndex: 3 });

    rerender({ layer, props: { name: "osm", opacity: 0.8, zIndex: 4 } });

    expect(layer.options).toMatchObject({ opacity: 0.8, zIndex: 4 });
    expect(registerLayer).toHaveBeenCalledOnce();
  });

  it("registers layers that aren't tile layers", () => {
    /** A group layer, which has no opacity. */
    const layer = layerGroup();

    expect(
      renderLayer({ layer, props: { name: "pins", opacity: 0.5 } }).entry()
        .layer
    ).toBe(layer);
  });
});
