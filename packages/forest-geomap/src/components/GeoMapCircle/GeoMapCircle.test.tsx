import { createTheme } from "@mui/material/styles";
import { Circle, latLng, LatLngBounds } from "leaflet";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  dragMarker,
  layersOf,
  markerTitled,
} from "../../../tests/utils/leaflet";
import {
  act,
  renderMap,
  RenderMapOptions,
  screen,
  waitFor,
} from "../../../tests/utils/render";
import GeoMapCircle, { GeoMapCircleProps } from "./GeoMapCircle";

/** A circle of 1 km around central London. */
const props: GeoMapCircleProps = { center: [51.5, -0.12], radius: 1000 };

/**
 * Renders a circle in a map and waits for it to be drawn.
 *
 * @param overrides - Circle props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result, the map and the circle layer.
 */
async function renderCircle(
  overrides: Partial<GeoMapCircleProps> = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(
    <GeoMapCircle {...props} {...overrides} />,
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
   * Returns the circle layers on the map.
   *
   * @returns The circles.
   */
  const circles = () => layersOf(map(), Circle);

  /**
   * Returns the only circle layer.
   *
   * @returns The circle.
   */
  const circle = () => {
    /** The circles. */
    const [only, ...rest] = circles();
    if (!only || rest.length) throw new Error("Expected one circle");
    return only;
  };

  /**
   * Renders the circle again with new props.
   *
   * @param next - Circle props.
   */
  const update = (next: Partial<GeoMapCircleProps>) =>
    rendered.rerenderMap(<GeoMapCircle {...props} {...next} />);

  return { ...rendered, map, circles, circle, update };
}

describe("GeoMapCircle", () => {
  it("draws a circle of the given centre and radius", async () => {
    /** The rendered circle. */
    const { circle } = await renderCircle();

    expect(circle().getLatLng()).toEqual(latLng(51.5, -0.12));
    expect(circle().getRadius()).toBe(1000);
  });

  it("draws in the primary colour with a 3-pixel outline and light fill", async () => {
    /** The rendered circle. */
    const { circle } = await renderCircle();

    expect(circle().options).toMatchObject({
      color: createTheme().palette.primary.main,
      weight: 3,
      fillOpacity: 0.2,
    });
  });

  it("follows changes to its centre, radius and style", async () => {
    /** The rendered circle. */
    const { circle, update } = await renderCircle();

    update({ center: [52, 0], radius: 500, color: "#ff0000", dashed: true });

    await waitFor(() => expect(circle().getRadius()).toBe(500));
    expect(circle().getLatLng()).toEqual(latLng(52, 0));
    expect(circle().options).toMatchObject({
      color: "#ff0000",
      dashArray: "6 6",
    });
  });

  it("draws nothing while hidden, and can't be fitted", async () => {
    /** The rendered circle. */
    const { circles, geoMap } = await renderCircle({ hidden: true });

    expect(circles()).toEqual([]);
    expect(geoMap().fitFeatures()).toBe(false);
  });

  it("fits its bounds into view", async () => {
    /** The rendered circle. */
    const { geoMap, map } = await renderCircle();
    /** Fits the view. */
    const fitBounds = vi.spyOn(map(), "fitBounds");

    expect(geoMap().fitFeatures()).toBe(true);

    /** The fitted bounds. */
    const bounds = fitBounds.mock.calls[0][0];
    if (!(bounds instanceof LatLngBounds)) throw new Error("Not bounds");
    expect(bounds.getCenter().lat).toBeCloseTo(51.5, 4);
    expect(
      latLng(51.5, -0.12).distanceTo([51.5, bounds.getEast()])
    ).toBeCloseTo(1000, -1);
  });

  it("reports clicks with its id", async () => {
    /** Click callback. */
    const onClick = vi.fn();
    /** The rendered circle. */
    const { circle } = await renderCircle({ id: "zone", onClick });

    act(() => {
      circle().fire("click", { latlng: circle().getLatLng() });
    });

    expect(onClick).toHaveBeenCalledExactlyOnceWith("zone");
  });

  it("opens its popup when clicked", async () => {
    /** The rendered circle. */
    const { circle } = await renderCircle({ popup: "Depot" });
    expect(screen.queryByText("Depot")).toBeNull();

    act(() => {
      circle().fire("click", { latlng: circle().getLatLng() });
    });

    expect(await screen.findByText("Depot")).toBeInTheDocument();
  });

  it("shows a permanent tooltip", async () => {
    await renderCircle({ tooltip: "Zone A", tooltipPermanent: true });

    expect(await screen.findByText("Zone A")).toBeInTheDocument();
  });

  it("has no handles unless editable", async () => {
    /** The rendered circle. */
    const { map } = await renderCircle();

    expect(() => markerTitled(map(), "Move")).toThrow();
  });

  describe("editable", () => {
    it("puts the move handle at the centre and the resize handle due east", async () => {
      /** The rendered circle. */
      const { map } = await renderCircle({ editable: true });

      expect(markerTitled(map(), "Move").getLatLng()).toEqual(
        latLng(51.5, -0.12)
      );
      /** The resize handle. */
      const resize = markerTitled(map(), "Resize").getLatLng();
      expect(resize.lat).toBeCloseTo(51.5, 6);
      expect(resize.lng).toBeGreaterThan(-0.12);
      expect(latLng(51.5, -0.12).distanceTo(resize)).toBeCloseTo(1000, -1);
    });

    it("moves while dragged and reports the move when dropped", async () => {
      /** Change callback. */
      const onChange = vi.fn();
      /** The rendered circle. */
      const { map, circle } = await renderCircle({ editable: true, onChange });

      act(() => dragMarker(markerTitled(map(), "Move"), [51.6, -0.2], false));
      await waitFor(() =>
        expect(circle().getLatLng()).toEqual(latLng(51.6, -0.2))
      );
      expect(onChange).not.toHaveBeenCalled();

      act(() => markerTitled(map(), "Move").fire("dragend"));
      expect(onChange).toHaveBeenCalledExactlyOnceWith({
        type: "circle",
        center: [51.6, -0.2],
        radius: 1000,
      });
    });

    it("resizes to the distance of the resize handle", async () => {
      /** Change callback. */
      const onChange = vi.fn();
      /** The rendered circle. */
      const { map } = await renderCircle({ editable: true, onChange });
      /** A point about 2 km north of the centre. */
      const north: [number, number] = [51.518, -0.12];

      act(() => dragMarker(markerTitled(map(), "Resize"), north));

      expect(onChange).toHaveBeenCalledExactlyOnceWith({
        type: "circle",
        center: [51.5, -0.12],
        radius: latLng(51.5, -0.12).distanceTo(north),
      });
    });

    it("returns to its props when the change isn't applied", async () => {
      /** The rendered circle. */
      const { map, circle } = await renderCircle({ editable: true });

      act(() => dragMarker(markerTitled(map(), "Move"), [51.6, -0.2]));

      await waitFor(() =>
        expect(circle().getLatLng()).toEqual(latLng(51.5, -0.12))
      );
      expect(markerTitled(map(), "Move").getLatLng()).toEqual(
        latLng(51.5, -0.12)
      );
    });
  });

  it("reads default props from the theme", async () => {
    /** The rendered circle. */
    const { circle } = await renderCircle(
      {},
      {
        theme: createTheme({
          components: {
            ForestGeoMapCircle: {
              defaultProps: { color: "#00ff00", weight: 7 },
            },
          },
        }),
      }
    );

    expect(circle().options).toMatchObject({ color: "#00ff00", weight: 7 });
  });
});

describe("GeoMapCircle accessibility", () => {
  it("has no violations with a permanent tooltip", async () => {
    await renderCircle({ tooltip: "Zone A", tooltipPermanent: true });
    await screen.findByText("Zone A");

    await expectNoA11yViolations();
  });

  it("has no violations with its popup open", async () => {
    /** The rendered circle. */
    const { circle } = await renderCircle({ popup: "Depot" });
    act(() => {
      circle().fire("click", { latlng: circle().getLatLng() });
    });
    await screen.findByText("Depot");

    await expectNoA11yViolations();
  });

  it("has no violations with its edit handles", async () => {
    /** The rendered circle. */
    const { map } = await renderCircle({ editable: true });
    markerTitled(map(), "Move");

    await expectNoA11yViolations();
  });
});
