import { createTheme } from "@mui/material/styles";
import { Circle, latLng, Marker, Polyline } from "leaflet";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import { layersOf } from "../../../tests/utils/leaflet";
import {
  act,
  renderMap,
  RenderMapOptions,
  screen,
  waitFor,
} from "../../../tests/utils/render";
import GeoMapDevice, { GeoMapDeviceProps } from "./GeoMapDevice";
import geoMapDeviceClasses, { geoMapDeviceName } from "./geoMapDeviceClasses";

/** A device just north of central London. */
const props: GeoMapDeviceProps = { id: "van", position: [51.52, -0.12] };

/**
 * Renders a device in a map centred on London at zoom 10, and waits for the map.
 *
 * @param overrides - Device props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result and helpers to find the device's layers.
 */
async function renderDevice(
  overrides: Partial<GeoMapDeviceProps> = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(
    <GeoMapDevice {...props} {...overrides} />,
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
   * Returns the device's marker, if drawn.
   *
   * @returns The marker.
   */
  const marker = () => layersOf(map(), Marker)[0];

  /**
   * Returns the device's root element inside the marker.
   *
   * @returns The root.
   */
  const root = () =>
    marker()
      ?.getElement()
      ?.querySelector<HTMLElement>(`.${geoMapDeviceClasses.root}`);

  /**
   * Returns the device's icon slot.
   *
   * @returns The icon element.
   */
  const icon = () =>
    root()?.querySelector<HTMLElement>(`.${geoMapDeviceClasses.icon}`);

  /**
   * Renders the device again with new props.
   *
   * @param next - Device props.
   */
  const update = (next: Partial<GeoMapDeviceProps>) =>
    rendered.rerenderMap(<GeoMapDevice {...props} {...next} />);

  return { ...rendered, map, marker, root, icon, update };
}

describe("GeoMapDevice", () => {
  it.each([
    ["without a position", { position: null }],
    ["while hidden", { hidden: true }],
  ])("draws nothing %s", async (_name, overrides) => {
    /** The rendered device. */
    const { marker, geoMap } = await renderDevice(overrides);

    expect(marker()).toBeUndefined();
    expect(geoMap().fitFeatures()).toBe(false);
  });

  it("draws a pin with a dot at its position by default", async () => {
    /** The rendered device. */
    const { marker, root, icon } = await renderDevice();

    await waitFor(() => expect(root()).toBeTruthy());
    expect(marker().getLatLng()).toEqual(latLng(51.52, -0.12));
    expect(root()).toHaveClass(
      geoMapDeviceClasses.root,
      geoMapDeviceClasses.pin
    );
    expect(
      root()?.querySelector("svg.ForestGeoMapDevice-pinShape")
    ).not.toBeNull();
    expect(icon()?.querySelector("span")).not.toBeNull();
    // The pin is 24 by 32 units, scaled to 32 pixels wide, with its tip at
    // 31 of 32 units down.
    expect(marker().options.icon?.options).toMatchObject({
      iconSize: [32, expect.closeTo(42.67, 2)],
      iconAnchor: [16, expect.closeTo(41.33, 2)],
    });
  });

  it("draws a puck with a heading arrow when it has a heading", async () => {
    /** The rendered device. */
    const { marker, root, icon } = await renderDevice({ heading: 45 });

    await waitFor(() => expect(root()).toHaveClass(geoMapDeviceClasses.puck));
    expect(
      icon()?.querySelector("[data-testid='NavigationIcon']")
    ).not.toBeNull();
    expect(icon()).toHaveStyle({ transform: "rotate(45deg)" });
    expect(marker().options.icon?.options).toMatchObject({
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });
  });

  it("draws only its icon, rotated, for none", async () => {
    /** The rendered device. */
    const { root, icon } = await renderDevice({
      variant: "none",
      heading: 90,
      icon: <svg data-testid="truck" />,
      color: "#ff0000",
    });

    await waitFor(() => expect(root()).toHaveClass(geoMapDeviceClasses.none));
    expect(icon()).toContainElement(screen.getByTestId("truck"));
    expect(icon()).toHaveStyle({
      transform: "rotate(90deg)",
      color: "rgb(255, 0, 0)",
    });
  });

  it("uses the given size", async () => {
    /** The rendered device. */
    const { marker } = await renderDevice({ variant: "puck", size: 40 });

    expect(marker().options.icon?.options.iconSize).toEqual([40, 40]);
  });

  describe("icon", () => {
    it("shows an image from iconUrl", async () => {
      /** The rendered device. */
      const { icon } = await renderDevice({ iconUrl: "/van.svg" });

      await waitFor(() =>
        expect(icon()?.querySelector("img")).toHaveAttribute("src", "/van.svg")
      );
      expect(icon()?.querySelector("img")).toHaveAttribute("alt", "");
    });

    it("tints the iconUrl image with tintIcon", async () => {
      /** The rendered device. */
      const { icon } = await renderDevice({
        iconUrl: "/van.svg",
        tintIcon: true,
      });

      await waitFor(() =>
        expect(
          icon()?.querySelector(".ForestGeoMapDevice-tinted")
        ).not.toBeNull()
      );
      expect(icon()?.querySelector("img")).toBeNull();
    });

    it("prefers icon to iconUrl", async () => {
      /** The rendered device. */
      const { icon } = await renderDevice({
        icon: <svg data-testid="truck" />,
        iconUrl: "/van.svg",
      });

      await waitFor(() =>
        expect(icon()).toContainElement(screen.getByTestId("truck"))
      );
      expect(icon()?.querySelector("img")).toBeNull();
    });

    it("contrasts with the marker colour, unless given a colour", async () => {
      /** The rendered device. */
      const { icon, update } = await renderDevice({ color: "#ffeb3b" });
      await waitFor(() =>
        expect(icon()).toHaveStyle({ color: "rgba(0, 0, 0, 0.87)" })
      );

      update({ color: "#ffeb3b", iconColor: "#0000ff" });

      await waitFor(() =>
        expect(icon()).toHaveStyle({ color: "rgb(0, 0, 255)" })
      );
    });

    it("falls back to white on a colour the theme can't parse", async () => {
      /** The rendered device. */
      const { icon } = await renderDevice({ color: "var(--brand)" });

      await waitFor(() =>
        expect(icon()).toHaveStyle({ color: "rgb(255, 255, 255)" })
      );
    });
  });

  it("colours the marker with a palette key", async () => {
    /** The rendered device. */
    const { root } = await renderDevice({ color: "error" });

    await waitFor(() =>
      expect(root()).toHaveStyle({ color: createTheme().palette.error.main })
    );
  });

  it("titles its marker, and reports clicks with its id", async () => {
    /** Click callback. */
    const onClick = vi.fn();
    /** The rendered device. */
    const { marker } = await renderDevice({ title: "Van 7", onClick });

    expect(marker().getElement()).toHaveAttribute("title", "Van 7");
    act(() => {
      marker().fire("click");
    });
    expect(onClick).toHaveBeenCalledExactlyOnceWith("van");
  });

  it.each([
    ["the tooltip when it is text", { tooltip: "Van 7" }, "Van 7"],
    ["its id otherwise", {}, "van"],
  ])("names a marker without a title after %s", async (_name, props, name) => {
    /** The rendered device. */
    const { marker } = await renderDevice(props);

    expect(marker().getElement()).toHaveAccessibleName(name);
  });

  it("opens its popup when clicked, and shows a permanent tooltip", async () => {
    /** The rendered device. */
    const { marker } = await renderDevice({
      popup: "Driver: Sam",
      tooltip: "Van 7",
      tooltipPermanent: true,
    });
    expect(await screen.findByText("Van 7")).toBeInTheDocument();

    act(() => {
      marker().fire("click");
    });

    expect(await screen.findByText("Driver: Sam")).toBeInTheDocument();
  });

  it("draws an accuracy circle of the given radius", async () => {
    /** The rendered device. */
    const { map, update } = await renderDevice({ accuracy: 50 });
    /** The accuracy circle. */
    const [circle] = layersOf(map(), Circle);

    expect(circle.getRadius()).toBe(50);
    expect(circle.getLatLng()).toEqual(latLng(51.52, -0.12));
    expect(circle.options.className).toBe(geoMapDeviceClasses.accuracy);

    update({ accuracy: 0 });
    await waitFor(() => expect(layersOf(map(), Circle)).toEqual([]));
  });

  it("draws its trail up to its position, keeping the most recent points", async () => {
    /** The rendered device. */
    const { map } = await renderDevice({
      trail: [
        [51.5, -0.15],
        [51.51, -0.14],
        [51.515, -0.13],
      ],
      trailLength: 2,
    });
    /** The trail. */
    const [trail] = layersOf(map(), Polyline).filter(
      (layer) => !(layer instanceof Circle)
    );

    expect(trail.getLatLngs()).toEqual([
      latLng(51.51, -0.14),
      latLng(51.515, -0.13),
      latLng(51.52, -0.12),
    ]);
    expect(trail.options.className).toBe(geoMapDeviceClasses.trail);
  });

  it("moves with its position", async () => {
    /** The rendered device. */
    const { marker, update } = await renderDevice();

    update({ position: [51.53, -0.1] });

    await waitFor(() =>
      expect(marker().getLatLng()).toEqual(latLng(51.53, -0.1))
    );
  });

  it("can be fitted into view as a device", async () => {
    /** The rendered device. */
    const { geoMap, map } = await renderDevice();
    /** Fits the view. */
    const fitBounds = vi.spyOn(map(), "fitBounds");

    expect(geoMap().fitFeatures({ kinds: ["shape"] })).toBe(false);
    expect(geoMap().fitFeatures({ kinds: ["device"] })).toBe(true);
    expect(fitBounds).toHaveBeenCalledOnce();
  });

  describe("focus", () => {
    it("zooms in on the device when focused, then follows it", async () => {
      /** The rendered device. */
      const { map, geoMap, root, marker, update } = await renderDevice();

      act(() => geoMap().setFocus("van"));

      await waitFor(() =>
        expect(map().getCenter()).toEqual(latLng(51.52, -0.12))
      );
      expect(map().getZoom()).toBe(16);
      expect(root()).toHaveClass(geoMapDeviceClasses.focused);
      expect(marker().options.zIndexOffset).toBe(1000);

      act(() => map().setZoom(17));
      update({ position: [51.53, -0.1] });

      await waitFor(() =>
        expect(map().getCenter()).toEqual(latLng(51.53, -0.1))
      );
      expect(map().getZoom()).toBe(17);
    });

    it("keeps a closer zoom, and zooms to focusZoom otherwise", async () => {
      /** The rendered device. */
      const { map, geoMap } = await renderDevice(
        { focusZoom: 12 },
        { mapProps: { zoom: 14 } }
      );

      act(() => geoMap().setFocus("van"));

      await waitFor(() =>
        expect(map().getCenter()).toEqual(latLng(51.52, -0.12))
      );
      expect(map().getZoom()).toBe(14);
    });

    it("stops following when the map is dragged", async () => {
      /** The rendered device. */
      const { map, geoMap } = await renderDevice();
      act(() => geoMap().setFocus("van"));

      act(() => {
        map().fire("dragstart");
      });

      expect(geoMap().focus).toBeNull();
    });

    it("focuses the device when it first gets a position, with autoFocus", async () => {
      /** The rendered device. */
      const { geoMap, update } = await renderDevice({
        autoFocus: true,
        position: null,
      });
      expect(geoMap().focus).toBeNull();

      update({ autoFocus: true });

      await waitFor(() => expect(geoMap().focus).toBe("van"));
    });

    it("doesn't focus without autoFocus", async () => {
      /** The rendered device. */
      const { geoMap, update } = await renderDevice({ position: null });

      update({});
      await new Promise((resolve) => setTimeout(resolve, 20));

      expect(geoMap().focus).toBeNull();
    });
  });

  it("reads default props from the theme", async () => {
    /** The rendered device. */
    const { root } = await renderDevice(
      {},
      {
        theme: createTheme({
          components: {
            [geoMapDeviceName]: { defaultProps: { variant: "puck" } },
          },
        }),
      }
    );

    await waitFor(() => expect(root()).toHaveClass(geoMapDeviceClasses.puck));
  });

  it("adds classes to its slots", async () => {
    await renderDevice({ classes: { root: "mine", icon: "other" } });

    await waitFor(() =>
      expect(
        document.querySelector(`.${geoMapDeviceClasses.root}`)
      ).toHaveClass("mine")
    );
    expect(document.querySelector(`.${geoMapDeviceClasses.icon}`)).toHaveClass(
      "other"
    );
  });
});

describe("GeoMapDevice accessibility", () => {
  it("has no violations as a titled pin", async () => {
    /** The rendered device. */
    const { root } = await renderDevice({ title: "Van 7" });
    await waitFor(() => expect(root()).toBeTruthy());

    await expectNoA11yViolations();
  });

  it("has no violations as a puck with a heading", async () => {
    /** The rendered device. */
    const { root } = await renderDevice({ heading: 45 });
    await waitFor(() => expect(root()).toHaveClass(geoMapDeviceClasses.puck));

    await expectNoA11yViolations();
  });

  it("has no violations with a permanent tooltip and its popup open", async () => {
    /** The rendered device. */
    const { marker } = await renderDevice({
      popup: "Driver: Sam",
      tooltip: "Van 7",
      tooltipPermanent: true,
    });
    await screen.findByText("Van 7");
    act(() => {
      marker().fire("click");
    });
    await screen.findByText("Driver: Sam");

    await expectNoA11yViolations();
  });
});
