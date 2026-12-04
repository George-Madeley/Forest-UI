import { createTheme } from "@mui/material/styles";
import { latLngBounds } from "leaflet";
import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderHook } from "../../../tests/utils/render";
import geoMapContext, {
  GeoMapContextValue,
} from "../../contexts/geoMapContext";
import useGeoMapShape, {
  GeoMapShapeProps,
  useStableValue,
} from "./useGeoMapShape";

/** The shape's bounds. */
const bounds = latLngBounds([51, -1], [52, 1]);

/**
 * Returns the shape's bounds.
 *
 * @returns The bounds.
 */
const getBounds = () => bounds;

/**
 * Renders the hook in a map context whose feature registration is a mock.
 *
 * @param initialProps - The shape's props.
 * @param deleteVertex - Deletes a vertex.
 * @returns The rendered hook, the registration mock and its cleanup mock.
 */
function renderShape(
  initialProps: GeoMapShapeProps<unknown> = {},
  deleteVertex?: (index: number) => void
) {
  /** Undoes a registration. */
  const unregister = vi.fn();
  /** Registers a feature. */
  const registerFeature = vi.fn<GeoMapContextValue["registerFeature"]>(
    () => unregister
  );
  /** The map state. */
  const value = {
    map: null,
    setMap: vi.fn(),
    layers: [],
    registerLayer: vi.fn(),
    baseLayer: null,
    setBaseLayer: vi.fn(),
    focus: null,
    setFocus: vi.fn(),
    drawMode: null,
    setDrawMode: vi.fn(),
    registerFeature,
    fitFeatures: vi.fn(),
    selectedVertex: null,
    setSelectedVertex: vi.fn(),
    deleteSelectedVertex: vi.fn(),
  } satisfies GeoMapContextValue;

  /**
   * Provides the map state.
   *
   * @param props - The children.
   * @returns The children inside the context.
   */
  function Wrapper(props: PropsWithChildren) {
    return (
      <geoMapContext.Provider value={value}>
        {props.children}
      </geoMapContext.Provider>
    );
  }

  /** The rendered hook. */
  const hook = renderHook(
    (props: GeoMapShapeProps<unknown>) =>
      useGeoMapShape(props, getBounds, deleteVertex),
    { initialProps, wrapper: Wrapper }
  );
  return { ...hook, registerFeature, unregister };
}

describe("useGeoMapShape", () => {
  it("uses the given id, or a generated one that stays the same", () => {
    expect(renderShape({ id: "zone" }).result.current.id).toBe("zone");

    /** A shape without an id. */
    const { result, rerender } = renderShape();
    /** The generated id. */
    const generated = result.current.id;
    rerender({ weight: 5 });

    expect(generated).not.toBe("");
    expect(result.current.id).toBe(generated);
  });

  it("styles the path with the defaults", () => {
    /** The default palette. */
    const { palette } = createTheme();

    expect(renderShape().result.current).toMatchObject({
      color: palette.primary.main,
      pathOptions: {
        color: palette.primary.main,
        weight: 3,
        fillOpacity: 0.2,
        dashArray: undefined,
      },
    });
  });

  it("styles the path with the given colour, weight, fill and dashes", () => {
    expect(
      renderShape({
        color: "#ff0000",
        weight: 1,
        fillOpacity: 0,
        dashed: true,
      }).result.current.pathOptions
    ).toEqual({
      color: "#ff0000",
      weight: 1,
      fillOpacity: 0,
      dashArray: "6 6",
    });
  });

  it("keeps the path options and handlers until their props change", () => {
    /** Click callback. */
    const onClick = vi.fn();
    /** The rendered hook. */
    const { result, rerender } = renderShape({ weight: 2, onClick });
    /** The first result. */
    const first = result.current;

    rerender({ weight: 2, onClick });
    expect(result.current.pathOptions).toBe(first.pathOptions);
    expect(result.current.eventHandlers).toBe(first.eventHandlers);

    rerender({ weight: 4, onClick });
    expect(result.current.pathOptions).not.toBe(first.pathOptions);
  });

  it("reports clicks with the shape's id", () => {
    /** Click callback. */
    const onClick = vi.fn();

    renderShape({ id: "zone", onClick }).result.current.eventHandlers.click();

    expect(onClick).toHaveBeenCalledExactlyOnceWith("zone");
  });

  it("ignores clicks without onClick", () => {
    expect(() =>
      renderShape().result.current.eventHandlers.click()
    ).not.toThrow();
  });

  it("registers the shape until it unmounts", () => {
    /** Deletes a vertex. */
    const deleteVertex = vi.fn();
    /** The rendered hook. */
    const { registerFeature, unregister, unmount } = renderShape(
      { id: "zone" },
      deleteVertex
    );

    expect(registerFeature).toHaveBeenCalledExactlyOnceWith({
      id: "zone",
      kind: "shape",
      getBounds,
      deleteVertex,
    });
    expect(registerFeature.mock.calls[0][0].getBounds()).toBe(bounds);

    unmount();
    expect(unregister).toHaveBeenCalledOnce();
  });

  it("unregisters the shape while it is hidden", () => {
    /** The rendered hook. */
    const { registerFeature, unregister, rerender } = renderShape({
      id: "zone",
      hidden: true,
    });
    expect(registerFeature).not.toHaveBeenCalled();

    rerender({ id: "zone" });
    expect(registerFeature).toHaveBeenCalledOnce();

    rerender({ id: "zone", hidden: true });
    expect(unregister).toHaveBeenCalledOnce();
  });

  it("registers again under a new id", () => {
    /** The rendered hook. */
    const { registerFeature, unregister, rerender } = renderShape({
      id: "a",
    });

    rerender({ id: "b" });

    expect(unregister).toHaveBeenCalledOnce();
    expect(registerFeature).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: "b" })
    );
  });
});

describe("useStableValue", () => {
  /**
   * Renders the hook.
   *
   * @param value - The first value.
   * @returns The rendered hook.
   */
  const renderStable = (value: unknown) =>
    renderHook((current: unknown) => useStableValue(current), {
      initialProps: value,
    });

  it.each([
    ["a position", [51.5, -0.12], [51.5, -0.12]],
    [
      "nested positions",
      [
        [0, 0],
        [1, 1],
      ],
      [
        [0, 0],
        [1, 1],
      ],
    ],
    ["a plain object", { lat: 1, lng: 2 }, { lat: 1, lng: 2 }],
    ["a mix", { center: [1, 2], radius: 5 }, { center: [1, 2], radius: 5 }],
  ])(
    "keeps the first instance of %s while equal values arrive",
    (_name, a, b) => {
      /** The rendered hook. */
      const { result, rerender } = renderStable(a);

      rerender(b);

      expect(result.current).toBe(a);
    }
  );

  it.each([
    ["a changed number", [1, 2], [1, 3]],
    ["a longer array", [1, 2], [1, 2, 3]],
    ["an extra key", { lat: 1 }, { lat: 1, lng: 2 }],
    ["a changed nested value", [[0, 0]], [[0, 1]]],
    ["an array for an object", { 0: 1 }, [1]],
    ["an object for null", null, {}],
  ])("returns the new instance for %s", (_name, a, b) => {
    /** The rendered hook. */
    const { result, rerender } = renderStable(a);

    rerender(b);

    expect(result.current).toBe(b);
  });

  it("keeps the new instance once a change has arrived", () => {
    /** The changed value. */
    const changed = [3, 4];
    /** The rendered hook. */
    const { result, rerender } = renderStable([1, 2]);

    rerender(changed);
    rerender([3, 4]);

    expect(result.current).toBe(changed);
  });

  it("returns primitives as they are", () => {
    /** The rendered hook. */
    const { result, rerender } = renderStable(1);

    rerender(2);
    expect(result.current).toBe(2);

    rerender(Number.NaN);
    rerender(Number.NaN);
    expect(result.current).toBeNaN();
  });
});
