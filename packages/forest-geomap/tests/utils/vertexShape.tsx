import { createTheme } from "@mui/material/styles";
import { LatLng, latLng, Marker, Path, Polyline } from "leaflet";
import { ComponentType } from "react";
import { describe, expect, it, vi } from "vitest";

import geoMapClasses from "../../src/components/GeoMap/geoMapClasses";
import { GeoMapPolygonProps } from "../../src/components/GeoMapPolygon";
import { GeoMapPosition } from "../../src/utils/geoMap";
import { dragMarker, layersOf } from "./leaflet";
import { act, renderMap, RenderMapOptions, waitFor } from "./render";

/** Props shared by `GeoMapPolygon` and `GeoMapPolyline`. */
type VertexShapeProps = Omit<GeoMapPolygonProps, "onChange"> & {
  /** Called with the edited shape. */
  onChange?: (shape: { type: string; positions: GeoMapPosition[] }) => void;
};

/** How a vertex shape differs from the others. */
export interface VertexShapeSpec {
  /** The component. */
  Component: ComponentType<VertexShapeProps>;
  /** Its theme key. */
  themeName: string;
  /** The shape type it reports. */
  type: "polygon" | "polyline";
  /** Whether the last vertex joins the first. */
  closed: boolean;
  /** Its default fewest vertices. */
  minVertices: number;
}

/** A triangle north of London. */
const triangle: GeoMapPosition[] = [
  [51.5, -0.2],
  [51.6, -0.1],
  [51.5, 0],
];

/**
 * Returns a handle's position, rounded to 6 decimal places.
 *
 * @param marker - The handle.
 * @returns The position.
 */
function rounded(marker: Marker): number[] {
  /** The handle's position. */
  const { lat, lng } = marker.getLatLng();
  return [lat, lng].map((value) => Math.round(value * 1e6) / 1e6);
}

/**
 * Tests the behaviour `GeoMapPolygon` and `GeoMapPolyline` share.
 *
 * @param spec - How the shape differs.
 */
export function describeVertexShape(spec: VertexShapeSpec) {
  /** The component. */
  const { Component } = spec;

  /**
   * Renders the shape in a map and waits for it to be drawn.
   *
   * @param props - Shape props.
   * @param options - Options for {@link renderMap}.
   * @returns The render result and helpers to find its layers.
   */
  async function renderShape(
    props: Partial<VertexShapeProps> = {},
    options: RenderMapOptions = {}
  ) {
    /** The rendered map. */
    const rendered = renderMap(
      <Component positions={triangle} {...props} />,
      options
    );
    await waitFor(() => expect(rendered.geoMap().map).not.toBeNull());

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
     * Returns the drawn shapes.
     *
     * @returns The Leaflet paths.
     */
    const paths = () => layersOf(map(), Polyline);

    /**
     * Returns the only drawn shape.
     *
     * @returns The Leaflet path.
     */
    const path = () => {
      /** The paths. */
      const [only, ...rest] = paths();
      if (!only || rest.length) throw new Error("Expected one path");
      return only;
    };

    /**
     * Returns the drawn vertices.
     *
     * @returns The vertices as positions.
     */
    const drawn = () =>
      [path().getLatLngs()]
        .flat(3)
        .filter((point) => point instanceof LatLng)
        .map((vertex) => {
          return [vertex.lat, vertex.lng];
        });

    /**
     * Returns the handles, split into vertex and midpoint handles.
     *
     * @returns The handles.
     */
    const handles = () => {
      /** Every handle. */
      const markers = layersOf(map(), Marker);
      /**
       * Whether a handle inserts a vertex.
       *
       * @param marker - The handle.
       * @returns `true` for a midpoint handle.
       */
      const isMidpoint = (marker: Marker) =>
        Boolean(
          marker.getElement()?.querySelector(`.${geoMapClasses.handleMidpoint}`)
        );
      return {
        vertices: markers.filter((marker) => !isMidpoint(marker)),
        midpoints: markers.filter(isMidpoint),
      };
    };

    /**
     * Finds the handle at a position.
     *
     * @param position - The handle's position.
     * @returns The handle.
     */
    const handleAt = (position: GeoMapPosition) => {
      /** The handle. */
      const marker = layersOf(map(), Marker).find((layer) =>
        layer.getLatLng().equals(position)
      );
      if (!marker) throw new Error(`No handle at ${position.join(", ")}`);
      return marker;
    };

    return { ...rendered, map, paths, path, drawn, handles, handleAt };
  }

  it("draws a line through the vertices", async () => {
    /** The rendered shape. */
    const { drawn } = await renderShape();

    expect(drawn()).toEqual(triangle);
  });

  it(`is ${spec.closed ? "" : "not "}closed`, async () => {
    /** The rendered shape. */
    const { path } = await renderShape();

    expect(path().toGeoJSON().geometry.type).toBe(
      spec.closed ? "Polygon" : "LineString"
    );
  });

  it("draws in the primary colour with a 3-pixel outline", async () => {
    /** The rendered shape. */
    const { path } = await renderShape();

    expect(path().options).toMatchObject({
      color: createTheme().palette.primary.main,
      weight: 3,
    });
  });

  it("follows changes to its vertices and style", async () => {
    /** The rendered shape. */
    const { drawn, path, rerenderMap } = await renderShape();

    rerenderMap(
      <Component
        color="#ff0000"
        positions={[
          [50, 0],
          [51, 1],
          [50, 2],
        ]}
      />
    );

    await waitFor(() =>
      expect(drawn()).toEqual([
        [50, 0],
        [51, 1],
        [50, 2],
      ])
    );
    expect(path().options.color).toBe("#ff0000");
  });

  it("draws nothing while hidden, and can't be fitted", async () => {
    /** The rendered shape. */
    const { paths, geoMap } = await renderShape({ hidden: true });

    expect(paths()).toEqual([]);
    expect(geoMap().fitFeatures()).toBe(false);
  });

  it("can't be fitted without vertices", async () => {
    expect((await renderShape({ positions: [] })).geoMap().fitFeatures()).toBe(
      false
    );
  });

  it("fits its vertices into view", async () => {
    /** The rendered shape. */
    const { geoMap, map } = await renderShape();
    /** Fits the view. */
    const fitBounds = vi.spyOn(map(), "fitBounds");

    geoMap().fitFeatures();

    expect(fitBounds.mock.calls[0][0]).toEqual(
      expect.objectContaining({
        _southWest: latLng(51.5, -0.2),
        _northEast: latLng(51.6, 0),
      })
    );
  });

  it("reports clicks with its id", async () => {
    /** Click callback. */
    const onClick = vi.fn();
    /** The rendered shape. */
    const { path } = await renderShape({ id: "route", onClick });

    act(() => {
      path().fire("click", { latlng: latLng(51.5, -0.1) });
    });

    expect(onClick).toHaveBeenCalledExactlyOnceWith("route");
  });

  it("has no handles unless editable", async () => {
    expect((await renderShape()).handles().vertices).toEqual([]);
  });

  describe("editable", () => {
    it(`puts a handle on every vertex and ${spec.closed ? "every" : "each inner"} edge`, async () => {
      /** The rendered shape. */
      const { handles } = await renderShape({ editable: true });

      expect(handles().vertices.map(rounded)).toEqual(triangle);
      expect(handles().midpoints.map(rounded)).toEqual([
        [51.55, -0.15],
        [51.55, -0.05],
        ...(spec.closed ? [[51.5, -0.1]] : []),
      ]);
    });

    it("moves a vertex while dragged, and reports it when dropped", async () => {
      /** Change callback. */
      const onChange = vi.fn();
      /** The rendered shape. */
      const { drawn, handleAt } = await renderShape({
        editable: true,
        onChange,
      });

      act(() => dragMarker(handleAt([51.6, -0.1]), [51.7, -0.1], false));
      await waitFor(() => expect(drawn()[1]).toEqual([51.7, -0.1]));
      expect(onChange).not.toHaveBeenCalled();

      act(() => handleAt([51.7, -0.1]).fire("dragend"));
      expect(onChange).toHaveBeenCalledExactlyOnceWith({
        type: spec.type,
        positions: [triangle[0], [51.7, -0.1], triangle[2]],
      });
    });

    it("inserts a vertex when a midpoint is dropped", async () => {
      /** Change callback. */
      const onChange = vi.fn();
      /** The rendered shape. */
      const { handleAt } = await renderShape({ editable: true, onChange });

      act(() => dragMarker(handleAt([51.55, -0.15]), [51.58, -0.16]));

      expect(onChange).toHaveBeenCalledExactlyOnceWith({
        type: spec.type,
        positions: [triangle[0], [51.58, -0.16], triangle[1], triangle[2]],
      });
    });

    it("hides the midpoints once maxVertices is reached", async () => {
      expect(
        (await renderShape({ editable: true, maxVertices: 3 })).handles()
          .midpoints
      ).toEqual([]);
    });

    it("deletes a vertex when right-clicked", async () => {
      /** Change callback. */
      const onChange = vi.fn();
      /** The rendered shape. */
      const { handleAt } = await renderShape({
        editable: true,
        onChange,
        positions: [...triangle, [51.4, -0.1]],
      });

      act(() => {
        handleAt([51.6, -0.1]).fire("contextmenu");
      });

      expect(onChange).toHaveBeenCalledExactlyOnceWith({
        type: spec.type,
        positions: [triangle[0], triangle[2], [51.4, -0.1]],
      });
    });

    it(`keeps at least ${spec.minVertices} vertices by default`, async () => {
      /** Change callback. */
      const onChange = vi.fn();
      /** The rendered shape. */
      const { handleAt } = await renderShape({
        editable: true,
        onChange,
        positions: triangle.slice(0, spec.minVertices),
      });

      act(() => {
        handleAt(triangle[0]).fire("contextmenu");
      });

      expect(onChange).not.toHaveBeenCalled();
    });

    it("keeps at least minVertices vertices", async () => {
      /** Change callback. */
      const onChange = vi.fn();
      /** The rendered shape. */
      const { handleAt } = await renderShape({
        editable: true,
        onChange,
        minVertices: 3,
      });

      act(() => {
        handleAt(triangle[0]).fire("contextmenu");
      });

      expect(onChange).not.toHaveBeenCalled();
    });

    it("selects a vertex when clicked, and deletes it with the map's Delete key", async () => {
      /** Change callback. */
      const onChange = vi.fn();
      /** The rendered shape. */
      const { geoMap, map, handleAt } = await renderShape({
        editable: true,
        id: "route",
        onChange,
        positions: [...triangle, [51.4, -0.1]],
      });

      act(() => {
        handleAt(triangle[1]).fire("click");
      });
      expect(geoMap().selectedVertex).toEqual({ shape: "route", index: 1 });
      await waitFor(() =>
        expect(
          handleAt(triangle[1])
            .getElement()
            ?.querySelector(`.${geoMapClasses.handleSelected}`)
        ).not.toBeNull()
      );

      act(() => {
        map().fire("keydown", {
          originalEvent: new KeyboardEvent("keydown", { key: "Delete" }),
        });
      });

      expect(onChange).toHaveBeenCalledExactlyOnceWith({
        type: spec.type,
        positions: [triangle[0], triangle[2], [51.4, -0.1]],
      });
    });

    it("clears its selection when a vertex is inserted", async () => {
      /** The rendered shape. */
      const { geoMap, handleAt } = await renderShape({
        editable: true,
        id: "route",
      });
      act(() => {
        handleAt(triangle[2]).fire("click");
      });

      act(() => dragMarker(handleAt([51.55, -0.15]), [51.58, -0.16]));

      expect(geoMap().selectedVertex).toBeNull();
    });

    it("returns to its props when the change isn't applied", async () => {
      /** The rendered shape. */
      const { drawn, handleAt } = await renderShape({ editable: true });

      act(() => dragMarker(handleAt([51.6, -0.1]), [51.7, -0.1]));

      await waitFor(() => expect(drawn()).toEqual(triangle));
    });
  });

  it("reads default props from the theme", async () => {
    /** The rendered shape. */
    const { path } = await renderShape(
      {},
      {
        theme: createTheme({
          components: {
            [spec.themeName]: { defaultProps: { color: "#00ff00" } },
          },
        }),
      }
    );

    expect(path().options.color).toBe("#00ff00");
    expect(path()).toBeInstanceOf(Path);
  });
}
