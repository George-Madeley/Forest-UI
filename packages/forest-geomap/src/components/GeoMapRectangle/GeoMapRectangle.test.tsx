import { createTheme } from "@mui/material/styles";
import { latLng, latLngBounds, Marker, Rectangle } from "leaflet";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { dragMarker, layersOf } from "../../../tests/utils/leaflet";
import {
  act,
  renderMap,
  RenderMapOptions,
  waitFor,
} from "../../../tests/utils/render";
import { GeoMapPosition } from "../../utils/geoMap";
import GeoMapRectangle, { GeoMapRectangleProps } from "./GeoMapRectangle";

/** A rectangle around central London. */
const props: GeoMapRectangleProps = {
  bounds: [
    [51.4, -0.2],
    [51.6, 0],
  ],
};

/**
 * Renders a rectangle in a map and waits for it to be drawn.
 *
 * @param overrides - Rectangle props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result and helpers to find its layers.
 */
async function renderRectangle(
  overrides: Partial<GeoMapRectangleProps> = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(
    <GeoMapRectangle {...props} {...overrides} />,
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
   * Returns the drawn rectangles.
   *
   * @returns The rectangles.
   */
  const rectangles = () => layersOf(map(), Rectangle);

  /**
   * Returns the only drawn rectangle's bounds.
   *
   * @returns The bounds.
   */
  const drawn = () => {
    /** The rectangles. */
    const [only, ...rest] = rectangles();
    if (!only || rest.length) throw new Error("Expected one rectangle");
    return only.getBounds();
  };

  /**
   * Finds the corner handle at a position.
   *
   * @param position - The corner.
   * @returns The handle.
   */
  const cornerAt = (position: GeoMapPosition) => {
    /** The handle. */
    const marker = layersOf(map(), Marker).find((layer) =>
      layer.getLatLng().equals(position)
    );
    if (!marker) throw new Error(`No handle at ${position.join(", ")}`);
    return marker;
  };

  return { ...rendered, map, rectangles, drawn, cornerAt };
}

describe("GeoMapRectangle", () => {
  it("draws the rectangle between its corners", async () => {
    expect((await renderRectangle()).drawn()).toEqual(
      latLngBounds([51.4, -0.2], [51.6, 0])
    );
  });

  it("accepts the corners in any order", async () => {
    expect(
      (
        await renderRectangle({
          bounds: [
            [51.4, 0],
            [51.6, -0.2],
          ],
        })
      ).drawn()
    ).toEqual(latLngBounds([51.4, -0.2], [51.6, 0]));
  });

  it("draws in the primary colour with a 3-pixel outline and light fill", async () => {
    /** The rendered rectangle. */
    const { rectangles } = await renderRectangle();

    expect(rectangles()[0].options).toMatchObject({
      color: createTheme().palette.primary.main,
      weight: 3,
      fillOpacity: 0.2,
    });
  });

  it("follows changes to its corners and style", async () => {
    /** The rendered rectangle. */
    const { drawn, rectangles, rerenderMap } = await renderRectangle();

    rerenderMap(
      <GeoMapRectangle
        bounds={[
          [50, 1],
          [51, 2],
        ]}
        fillOpacity={0.5}
      />
    );

    await waitFor(() =>
      expect(drawn()).toEqual(latLngBounds([50, 1], [51, 2]))
    );
    expect(rectangles()[0].options.fillOpacity).toBe(0.5);
  });

  it("draws nothing while hidden, and can't be fitted", async () => {
    /** The rendered rectangle. */
    const { rectangles, geoMap } = await renderRectangle({ hidden: true });

    expect(rectangles()).toEqual([]);
    expect(geoMap().fitFeatures()).toBe(false);
  });

  it("fits its corners into view", async () => {
    /** The rendered rectangle. */
    const { geoMap, map } = await renderRectangle();
    /** Fits the view. */
    const fitBounds = vi.spyOn(map(), "fitBounds");

    geoMap().fitFeatures();

    expect(fitBounds.mock.calls[0][0]).toEqual(
      latLngBounds([51.4, -0.2], [51.6, 0])
    );
  });

  it("reports clicks with its id", async () => {
    /** Click callback. */
    const onClick = vi.fn();
    /** The rendered rectangle. */
    const { rectangles } = await renderRectangle({ id: "site", onClick });

    act(() => {
      rectangles()[0].fire("click", { latlng: latLng(51.5, -0.1) });
    });

    expect(onClick).toHaveBeenCalledExactlyOnceWith("site");
  });

  it("has no handles unless editable", async () => {
    /** The rendered rectangle. */
    const { map } = await renderRectangle();

    expect(layersOf(map(), Marker)).toEqual([]);
  });

  describe("editable", () => {
    it("puts a resize handle on each corner", async () => {
      /** The rendered rectangle. */
      const { map } = await renderRectangle({ editable: true });
      /** The handles. */
      const handles = layersOf(map(), Marker);

      expect(handles.map((marker) => marker.options.title)).toEqual([
        "Resize",
        "Resize",
        "Resize",
        "Resize",
      ]);
      expect(handles.map((marker) => marker.getLatLng())).toEqual([
        latLng(51.4, -0.2),
        latLng(51.4, 0),
        latLng(51.6, 0),
        latLng(51.6, -0.2),
      ]);
    });

    it("resizes from the opposite corner while dragged, and reports it when dropped", async () => {
      /** Change callback. */
      const onChange = vi.fn();
      /** The rendered rectangle. */
      const { drawn, cornerAt } = await renderRectangle({
        editable: true,
        onChange,
      });

      /** The north-east corner. */
      const corner = cornerAt([51.6, 0]);
      act(() => dragMarker(corner, [51.7, 0.1], false));
      await waitFor(() =>
        expect(drawn()).toEqual(latLngBounds([51.4, -0.2], [51.7, 0.1]))
      );
      expect(onChange).not.toHaveBeenCalled();

      act(() => corner.fire("dragend"));
      expect(onChange).toHaveBeenCalledExactlyOnceWith({
        type: "rectangle",
        bounds: [
          [51.4, -0.2],
          [51.7, 0.1],
        ],
      });
    });

    it("reports the south-west corner first when a corner is dragged past its opposite", async () => {
      /** Change callback. */
      const onChange = vi.fn();
      /** The rendered rectangle. */
      const { cornerAt } = await renderRectangle({ editable: true, onChange });

      act(() => dragMarker(cornerAt([51.6, 0]), [51.3, -0.3]));

      expect(onChange).toHaveBeenCalledExactlyOnceWith({
        type: "rectangle",
        bounds: [
          [51.3, -0.3],
          [51.4, -0.2],
        ],
      });
    });

    it("returns to its props when the change isn't applied", async () => {
      /** The rendered rectangle. */
      const { drawn, cornerAt } = await renderRectangle({ editable: true });

      act(() => dragMarker(cornerAt([51.6, 0]), [51.7, 0.1]));

      await waitFor(() =>
        expect(drawn()).toEqual(latLngBounds([51.4, -0.2], [51.6, 0]))
      );
    });
  });

  it("reads default props from the theme", async () => {
    /** The rendered rectangle. */
    const { rectangles } = await renderRectangle(
      {},
      {
        theme: createTheme({
          components: {
            ForestGeoMapRectangle: { defaultProps: { color: "#00ff00" } },
          },
        }),
      }
    );

    expect(rectangles()[0].options.color).toBe("#00ff00");
  });
});

describe("GeoMapRectangle accessibility", () => {
  it("has no violations", async () => {
    await renderRectangle();

    await expectNoA11yViolations();
  });

  it("has no violations with its resize handles shown", async () => {
    await renderRectangle({ editable: true });

    await expectNoA11yViolations();
  });
});
