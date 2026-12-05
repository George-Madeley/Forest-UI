import { createTheme } from "@mui/material/styles";
import {
  Circle,
  CircleMarker,
  latLng,
  Polygon,
  Polyline,
  Rectangle,
} from "leaflet";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { layersOf } from "../../../tests/utils/leaflet";
import {
  act,
  renderMap,
  RenderMapOptions,
  waitFor,
} from "../../../tests/utils/render";
import { GeoMapDrawMode } from "../../contexts/geoMapContext";
import geoMapClasses from "../GeoMap/geoMapClasses";
import GeoMapDraw, { GeoMapDrawProps } from "./GeoMapDraw";

/**
 * Renders the drawing layer in a map at zoom 10, where 12 pixels are about
 * 1.1 km, and chooses a tool.
 *
 * @param mode - The drawing tool, or `null` for none.
 * @param props - Draw props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result, the create callback and helpers to draw.
 */
async function renderDraw(
  mode: GeoMapDrawMode | null,
  props: Partial<GeoMapDrawProps> = {},
  options: RenderMapOptions = {}
) {
  /** Called with each finished shape. */
  const onCreate = vi.fn();
  /** The rendered map. */
  const rendered = renderMap(
    <GeoMapDraw onCreate={onCreate} {...props} />,
    options
  );
  await waitFor(() => expect(rendered.geoMap().map).not.toBeNull());
  act(() => rendered.geoMap().setDrawMode(mode));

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
   * Clicks the map.
   *
   * @param lat - Latitude.
   * @param lng - Longitude.
   */
  const click = (lat: number, lng: number) =>
    act(() => {
      map().fire("click", { latlng: latLng(lat, lng) });
    });

  /**
   * Moves the mouse over the map.
   *
   * @param lat - Latitude.
   * @param lng - Longitude.
   */
  const move = (lat: number, lng: number) =>
    act(() => {
      map().fire("mousemove", { latlng: latLng(lat, lng) });
    });

  /**
   * Presses a key while the map has focus.
   *
   * @param key - The key.
   */
  const press = (key: string) =>
    act(() => {
      map().fire("keydown", {
        originalEvent: new KeyboardEvent("keydown", { key }),
      });
    });

  /**
   * Returns the vertex markers drawn so far.
   *
   * @returns The markers.
   */
  const vertices = () =>
    // Circle extends CircleMarker; only the vertex markers are CircleMarkers.
    layersOf(map(), CircleMarker).filter(
      (layer) => layer.constructor === CircleMarker
    );

  return { ...rendered, onCreate, map, click, move, press, vertices };
}

describe("GeoMapDraw", () => {
  it("does nothing without a drawing tool", async () => {
    /** The rendered drawing layer. */
    const { click, onCreate, map } = await renderDraw(null);

    click(51.5, -0.1);
    click(51.6, -0.1);

    expect(onCreate).not.toHaveBeenCalled();
    expect(map().getContainer()).not.toHaveClass(geoMapClasses.drawing);
  });

  it("marks the map as drawing and turns off double-click zoom until done", async () => {
    /** The rendered drawing layer. */
    const { map, geoMap } = await renderDraw("polygon");

    expect(map().getContainer()).toHaveClass(geoMapClasses.drawing);
    expect(map().doubleClickZoom.enabled()).toBe(false);

    act(() => geoMap().setDrawMode(null));

    expect(map().getContainer()).not.toHaveClass(geoMapClasses.drawing);
    expect(map().doubleClickZoom.enabled()).toBe(true);
  });

  it("leaves double-click zoom off if it was off before", async () => {
    /** The rendered drawing layer. */
    const { map, geoMap } = await renderDraw(
      null,
      {},
      {
        mapProps: { mapOptions: { doubleClickZoom: false } },
      }
    );

    act(() => geoMap().setDrawMode("circle"));
    act(() => geoMap().setDrawMode(null));

    expect(map().doubleClickZoom.enabled()).toBe(false);
  });

  describe("circle", () => {
    it("takes the centre, then the radius, and previews it", async () => {
      /** The rendered drawing layer. */
      const { click, move, map, onCreate, geoMap } = await renderDraw("circle");

      click(51.5, -0.1);
      move(51.51, -0.1);
      /** The preview. */
      const [preview] = layersOf(map(), Circle).filter(
        (layer) => layer.constructor === Circle
      );
      expect(preview.getRadius()).toBeCloseTo(
        latLng(51.5, -0.1).distanceTo([51.51, -0.1])
      );

      click(51.52, -0.1);

      expect(onCreate).toHaveBeenCalledExactlyOnceWith({
        type: "circle",
        center: [51.5, -0.1],
        radius: latLng(51.5, -0.1).distanceTo([51.52, -0.1]),
      });
      expect(geoMap().drawMode).toBeNull();
    });
  });

  describe("rectangle", () => {
    it("takes two opposite corners in any order, and previews it", async () => {
      /** The rendered drawing layer. */
      const { click, move, map, onCreate } = await renderDraw("rectangle");

      click(51.6, 0);
      move(51.5, -0.1);
      expect(layersOf(map(), Rectangle)).toHaveLength(1);

      click(51.4, -0.2);

      expect(onCreate).toHaveBeenCalledExactlyOnceWith({
        type: "rectangle",
        bounds: [
          [51.4, -0.2],
          [51.6, 0],
        ],
      });
    });
  });

  describe("polygon", () => {
    it("adds a vertex per click, and finishes when the first vertex is clicked", async () => {
      /** The rendered drawing layer. */
      const { click, vertices, onCreate, geoMap } = await renderDraw("polygon");

      click(51.5, -0.2);
      click(51.6, -0.1);
      click(51.5, 0);
      expect(vertices()).toHaveLength(3);
      expect(vertices()[0].getRadius()).toBe(6);
      expect(vertices()[1].getRadius()).toBe(4);

      click(51.5001, -0.2001);

      expect(onCreate).toHaveBeenCalledExactlyOnceWith({
        type: "polygon",
        positions: [
          [51.5, -0.2],
          [51.6, -0.1],
          [51.5, 0],
        ],
      });
      expect(geoMap().drawMode).toBeNull();
    });

    it("finishes with Enter", async () => {
      /** The rendered drawing layer. */
      const { click, press, onCreate } = await renderDraw("polygon");
      click(51.5, -0.2);
      click(51.6, -0.1);
      click(51.5, 0);

      press("Enter");

      expect(onCreate).toHaveBeenCalledWith(
        expect.objectContaining({ type: "polygon" })
      );
    });

    it("adds a vertex at the map's centre with Space", async () => {
      /** The rendered drawing layer. */
      const { press, map, onCreate } = await renderDraw("polygon");
      for (const center of [
        [51.5, -0.2],
        [51.6, -0.1],
        [51.5, 0],
      ] satisfies [number, number][]) {
        act(() => {
          map().setView(center, 10, { animate: false });
        });
        press(" ");
      }

      press("Enter");

      expect(onCreate).toHaveBeenCalledOnce();
      /** The drawn polygon's vertices, rounded. */
      const positions = onCreate.mock.lastCall![0].positions.map(
        ([lat, lng]: [number, number]) => [
          Math.round(lat * 10) / 10,
          Math.round(lng * 10) / 10,
        ]
      );
      expect(positions).toEqual([
        [51.5, -0.2],
        [51.6, -0.1],
        [51.5, 0],
      ]);
    });

    it("can't be finished with fewer than minVertices vertices", async () => {
      /** The rendered drawing layer. */
      const { click, press, onCreate, vertices } = await renderDraw("polygon", {
        minVertices: 4,
      });
      click(51.5, -0.2);
      click(51.6, -0.1);
      click(51.5, 0);

      press("Enter");
      click(51.5001, -0.2001);

      expect(onCreate).not.toHaveBeenCalled();
      expect(vertices()).toHaveLength(3);
    });

    it("previews the shape up to the mouse", async () => {
      /** The rendered drawing layer. */
      const { click, move, map } = await renderDraw("polygon");
      click(51.5, -0.2);
      click(51.6, -0.1);

      move(51.5, 0);

      expect(layersOf(map(), Polygon)[0].getLatLngs()).toEqual([
        [latLng(51.5, -0.2), latLng(51.6, -0.1), latLng(51.5, 0)],
      ]);
    });

    it("finishes by itself at maxVertices", async () => {
      /** The rendered drawing layer. */
      const { click, onCreate } = await renderDraw("polygon", {
        maxVertices: 3,
      });

      click(51.5, -0.2);
      click(51.6, -0.1);
      click(51.5, 0);

      expect(onCreate).toHaveBeenCalledOnce();
    });
  });

  describe("polyline", () => {
    it("adds a point per click, and finishes when the last point is clicked again", async () => {
      /** The rendered drawing layer. */
      const { click, onCreate } = await renderDraw("polyline");

      click(51.5, -0.2);
      click(51.6, -0.1);
      click(51.6001, -0.1001);

      expect(onCreate).toHaveBeenCalledExactlyOnceWith({
        type: "polyline",
        positions: [
          [51.5, -0.2],
          [51.6, -0.1],
        ],
      });
    });

    it("needs two points", async () => {
      /** The rendered drawing layer. */
      const { click, press, onCreate } = await renderDraw("polyline");
      click(51.5, -0.2);

      press("Enter");
      click(51.5001, -0.2001);

      expect(onCreate).not.toHaveBeenCalled();
    });

    it("previews the line up to the mouse", async () => {
      /** The rendered drawing layer. */
      const { click, move, map } = await renderDraw("polyline");
      click(51.5, -0.2);

      move(51.6, -0.1);

      expect(
        layersOf(map(), Polyline)
          .filter((layer) => layer.constructor === Polyline)[0]
          .getLatLngs()
      ).toEqual([latLng(51.5, -0.2), latLng(51.6, -0.1)]);
    });
  });

  describe("editing", () => {
    it.each([
      ["right-click", "contextmenu"],
      ["Backspace", "Backspace"],
    ])("removes the last point with %s", async (_name, action) => {
      /** The rendered drawing layer. */
      const { click, press, map, vertices } = await renderDraw("polygon");
      click(51.5, -0.2);
      click(51.6, -0.1);

      if (action === "contextmenu")
        act(() => {
          map().fire("contextmenu");
        });
      else press(action);

      expect(vertices()).toHaveLength(1);
    });

    it("cancels the shape with Escape, and stops drawing with a second Escape", async () => {
      /** The rendered drawing layer. */
      const { click, press, vertices, geoMap } = await renderDraw("polygon");
      click(51.5, -0.2);
      click(51.6, -0.1);

      press("Escape");
      expect(vertices()).toEqual([]);
      expect(geoMap().drawMode).toBe("polygon");

      press("Escape");
      expect(geoMap().drawMode).toBeNull();
    });

    it("starts again when the tool changes", async () => {
      /** The rendered drawing layer. */
      const { click, vertices, geoMap, onCreate } = await renderDraw("polygon");
      click(51.5, -0.2);
      click(51.6, -0.1);

      act(() => geoMap().setDrawMode("circle"));
      expect(vertices()).toEqual([]);

      click(51.5, -0.1);
      click(51.52, -0.1);
      expect(onCreate).toHaveBeenCalledWith(
        expect.objectContaining({ type: "circle", center: [51.5, -0.1] })
      );
    });
  });

  it("keeps drawing after a shape with exitOnCreate false", async () => {
    /** The rendered drawing layer. */
    const { click, onCreate, geoMap } = await renderDraw("circle", {
      exitOnCreate: false,
    });

    click(51.5, -0.1);
    click(51.52, -0.1);
    click(51.6, -0.1);
    click(51.62, -0.1);

    expect(onCreate).toHaveBeenCalledTimes(2);
    expect(geoMap().drawMode).toBe("circle");
  });

  it("snaps within the given distance", async () => {
    /** The rendered drawing layer. */
    const { click, onCreate } = await renderDraw("polygon", {
      snapDistance: 0,
    });
    click(51.5, -0.2);
    click(51.6, -0.1);
    click(51.5, 0);

    // About 4 pixels away; Leaflet rounds positions to whole pixels.
    click(51.5, -0.205);
    expect(onCreate).not.toHaveBeenCalled();

    click(51.5, -0.2);
    expect(onCreate).toHaveBeenCalledOnce();
  });

  it("draws in the given colour, or the theme's default", async () => {
    /** The rendered drawing layer. */
    const { click, map } = await renderDraw(
      "polygon",
      {},
      {
        theme: createTheme({
          components: {
            ForestGeoMapDraw: { defaultProps: { color: "#00ff00" } },
          },
        }),
      }
    );

    click(51.5, -0.2);

    expect(layersOf(map(), Polygon)[0].options).toMatchObject({
      color: "#00ff00",
      dashArray: "6 6",
    });
  });
});

describe("GeoMapDraw accessibility", () => {
  it("has no violations without a drawing tool", async () => {
    await renderDraw(null);

    await expectNoA11yViolations();
  });

  it("has no violations while drawing a polygon", async () => {
    /** The rendered drawing layer. */
    const { click, move, vertices } = await renderDraw("polygon");
    click(51.5, -0.2);
    click(51.6, -0.1);
    move(51.5, 0);
    expect(vertices()).toHaveLength(2);

    await expectNoA11yViolations();
  });
});
