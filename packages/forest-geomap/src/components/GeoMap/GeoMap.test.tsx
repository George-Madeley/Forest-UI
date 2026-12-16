import { createTheme } from "@mui/material/styles";
import { latLngBounds } from "leaflet";
import { createRef, ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  fireEvent,
  renderMap,
  renderWithProviders,
  waitFor,
} from "../../../tests/utils/render";
import useGeoMap from "../../hooks/useGeoMap";
import GeoMapProvider from "../../providers/GeoMapProvider";
import GeoMap from "./GeoMap";
import geoMapClasses, { geoMapName } from "./geoMapClasses";

afterEach(() => {
  vi.unstubAllGlobals();
});

/**
 * Renders a map and waits for Leaflet to create it.
 *
 * @param options - Options for {@link renderMap}.
 * @param children - The map's children.
 * @returns The render result, the map state and the Leaflet map.
 */
async function renderReady(
  options: Parameters<typeof renderMap>[1] = {},
  children: ReactNode = null
) {
  /** The rendered map. */
  const rendered = renderMap(children, options);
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
   * Returns the root element.
   *
   * @returns The root.
   */
  const root = () => {
    /** The root. */
    const element = rendered.container.querySelector<HTMLElement>(
      `.${geoMapClasses.root}`
    );
    if (!element) throw new Error("No root");
    return element;
  };

  return { ...rendered, map, root };
}

describe("GeoMap", () => {
  it("renders a Leaflet map inside the root", async () => {
    /** The rendered map. */
    const { root } = await renderReady({ mapProps: { className: "mine" } });

    expect(root()).toHaveClass(geoMapClasses.root, "mine");
    expect(root().firstElementChild).toHaveClass(
      geoMapClasses.map,
      "leaflet-container"
    );
  });

  it("is a region named Map by default", async () => {
    /** The rendered map. */
    const { root } = await renderReady({});

    expect(root()).toHaveAttribute("role", "region");
    expect(root()).toHaveAccessibleName("Map");
  });

  it("takes the region's name from aria-label", async () => {
    /** The rendered map. */
    const { root } = await renderReady({
      mapProps: { "aria-label": "Device locations" },
    });

    expect(root()).toHaveAccessibleName("Device locations");
  });

  it("starts at the given centre and zoom", async () => {
    /** The rendered map. */
    const { map } = await renderReady();

    expect(map().getCenter()).toEqual({ lat: 51.5, lng: -0.12 });
    expect(map().getZoom()).toBe(10);
  });

  it("moves to a new centre and keeps the user's zoom", async () => {
    /** The rendered map. */
    const { map, rerender } = await renderReady({
      mapProps: { center: [10, 20], zoom: 4 },
    });
    map().setZoom(6, { animate: false });

    rerender(<GeoMap center={[51.5, -0.12]} zoom={4} />);

    await waitFor(() =>
      expect(map().getCenter()).toEqual({ lat: 51.5, lng: -0.12 })
    );
    expect(map().getZoom()).toBe(6);
  });

  it("zooms to a new zoom level", async () => {
    /** The rendered map. */
    const { map, rerender } = await renderReady({
      mapProps: { center: [10, 20], zoom: 4 },
    });

    rerender(<GeoMap center={[10, 20]} zoom={8} />);

    await waitFor(() => expect(map().getZoom()).toBe(8));
  });

  it("keeps the user's pan when only the zoom changes", async () => {
    /** The rendered map. */
    const { map, rerender } = await renderReady({
      mapProps: { center: [10, 20], zoom: 4 },
    });
    map().setView([30, 40], 4, { animate: false });

    rerender(<GeoMap center={[10, 20]} zoom={8} />);

    await waitFor(() => expect(map().getZoom()).toBe(8));
    expect(map().getCenter().lat).toBeCloseTo(30);
    expect(map().getCenter().lng).toBeCloseTo(40);
  });

  it("stays where the user moved it while the centre is unchanged", async () => {
    /** The rendered map. */
    const { map, rerender } = await renderReady({
      mapProps: { center: [10, 20], zoom: 4 },
    });
    map().setView([30, 40], 4, { animate: false });

    rerender(<GeoMap center={[10, 20]} zoom={4} />);
    rerender(<GeoMap center={{ lat: 10, lng: 20 }} zoom={4} />);

    expect(map().getCenter()).toEqual({ lat: 30, lng: 40 });
  });

  it("starts at the centre of the world at zoom 2 by default", async () => {
    /** The rendered map. */
    const { map } = await renderReady({
      mapProps: { center: undefined, zoom: undefined },
    });

    expect(map().getCenter()).toEqual({ lat: 0, lng: 0 });
    expect(map().getZoom()).toBe(2);
  });

  it("limits zoom and panning, by default and as given", async () => {
    expect((await renderReady()).map().options).toMatchObject({
      minZoom: 2,
      maxZoom: 18,
      maxBounds: latLngBounds([-89.999, -179.999], [89.999, 179.999]),
      maxBoundsViscosity: 1,
    });

    expect(
      (
        await renderReady({
          mapProps: { minZoom: 4, maxZoom: 12, maxBounds: false },
        })
      ).map().options
    ).toMatchObject({ minZoom: 4, maxZoom: 12, maxBounds: undefined });
  });

  it("passes further map options to Leaflet", async () => {
    expect(
      (
        await renderReady({
          mapProps: {
            mapOptions: { doubleClickZoom: false, maxBoundsViscosity: 0.5 },
          },
        })
      ).map().options
    ).toMatchObject({ doubleClickZoom: false, maxBoundsViscosity: 0.5 });
  });

  it("shows Leaflet's zoom buttons only when asked", async () => {
    expect(
      (await renderReady()).container.querySelector(".leaflet-control-zoom")
    ).toBeNull();
    expect(
      (
        await renderReady({ mapProps: { zoomControl: true } })
      ).container.querySelector(".leaflet-control-zoom")
    ).not.toBeNull();
  });

  describe("attribution", () => {
    /**
     * Returns the attribution control's text.
     *
     * @param container - The rendered container.
     * @returns The text.
     */
    const attribution = (container: HTMLElement) =>
      container.querySelector(".leaflet-control-attribution");

    it("credits Leaflet by default", async () => {
      /** The rendered map. */
      const { container } = await renderReady();

      expect(attribution(container)?.querySelector("a")).toHaveAttribute(
        "href",
        "https://leafletjs.com"
      );
    });

    it("uses the given prefix, and follows changes", async () => {
      /** The rendered map. */
      const { container, rerender } = await renderReady({
        mapProps: { attributionPrefix: "Maps by Forest" },
      });
      expect(attribution(container)).toHaveTextContent("Maps by Forest");

      rerender(
        <GeoMap attributionPrefix="Maps by us" center={[0, 0]} zoom={2} />
      );
      await waitFor(() =>
        expect(attribution(container)).toHaveTextContent("Maps by us")
      );
    });

    it("removes the prefix when false", async () => {
      /** The rendered map. */
      const { container } = await renderReady({
        mapProps: { attributionPrefix: false },
      });

      expect(attribution(container)).toBeEmptyDOMElement();
    });
  });

  describe("scrollWheelZoom", () => {
    it.each([
      [undefined, true],
      [true, true],
      [false, false],
    ])("with %s zooms on scroll: %s", async (scrollWheelZoom, enabled) => {
      expect(
        (await renderReady({ mapProps: { scrollWheelZoom } }))
          .map()
          .scrollWheelZoom.enabled()
      ).toBe(enabled);
    });

    it("with focus zooms on scroll only while the map has focus", async () => {
      /** The rendered map. */
      const { map, root } = await renderReady({
        mapProps: { scrollWheelZoom: "focus" },
      });
      expect(map().scrollWheelZoom.enabled()).toBe(false);
      expect(root()).not.toHaveClass(geoMapClasses.focused);

      fireEvent.focus(root().firstElementChild ?? root());
      await waitFor(() => expect(map().scrollWheelZoom.enabled()).toBe(true));
      expect(root()).toHaveClass(geoMapClasses.focused);

      fireEvent.blur(root().firstElementChild ?? root(), {
        relatedTarget: document.body,
      });
      await waitFor(() => expect(map().scrollWheelZoom.enabled()).toBe(false));
      expect(root()).not.toHaveClass(geoMapClasses.focused);
    });

    it("keeps focus while it moves within the map", async () => {
      /** The rendered map. */
      const { map, root, container } = await renderReady(
        { mapProps: { scrollWheelZoom: "focus" } },
        null
      );
      /** The Leaflet container. */
      const inner = root().firstElementChild ?? root();
      fireEvent.focus(inner);

      fireEvent.blur(inner, {
        relatedTarget: container.querySelector(".leaflet-control-attribution"),
      });

      await waitFor(() => expect(map().scrollWheelZoom.enabled()).toBe(true));
    });

    it("follows changes after the map is created", async () => {
      /** The rendered map. */
      const { map, rerender } = await renderReady();

      rerender(<GeoMap center={[0, 0]} scrollWheelZoom={false} zoom={2} />);

      await waitFor(() => expect(map().scrollWheelZoom.enabled()).toBe(false));
    });
  });

  it("re-measures the map when its root resizes", async () => {
    /** Callbacks of the created observers. */
    const observers: ResizeObserverCallback[] = [];
    /** Stops observing. */
    const disconnect = vi.fn();
    vi.stubGlobal(
      "ResizeObserver",
      class {
        /**
         * Records the callback.
         *
         * @param callback - Called on resize.
         */
        constructor(callback: ResizeObserverCallback) {
          observers.push(callback);
        }
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = disconnect;
      }
    );
    /** The rendered map. */
    const { map, unmount } = await renderReady();
    /** Re-measures the map. */
    const invalidateSize = vi.spyOn(map(), "invalidateSize");

    act(() => observers.forEach((callback) => callback([], {} as never)));
    expect(invalidateSize).toHaveBeenCalled();

    unmount();
    expect(disconnect).toHaveBeenCalled();
  });

  it("forwards the ref to the root", () => {
    /** Object ref. */
    const ref = createRef<HTMLDivElement>();
    /** Callback ref. */
    const callback = vi.fn();

    renderWithProviders(
      <>
        <GeoMap ref={ref} />
        <GeoMap ref={callback} />
      </>
    );

    expect(ref.current).toHaveClass(geoMapClasses.root);
    expect(callback).toHaveBeenCalledWith(expect.any(HTMLDivElement));
  });

  it("applies sx to the root", async () => {
    /** The rendered map. */
    const { root } = await renderReady({ mapProps: { sx: { height: 250 } } });

    expect(root()).toHaveStyle({ height: "250px" });
  });

  it("shares the map with a provider around it", async () => {
    /** The map state seen outside the map. */
    const seen: unknown[] = [];

    /**
     * Records the map from outside `GeoMap`.
     *
     * @returns Nothing.
     */
    function Outside() {
      seen.push(useGeoMap().map);
      return null;
    }

    renderWithProviders(
      <GeoMapProvider>
        <GeoMap />
        <Outside />
      </GeoMapProvider>
    );

    await waitFor(() => expect(seen.at(-1)).not.toBeNull());
  });

  it("reads default props from the theme", async () => {
    /** The rendered map. */
    const { map } = await renderReady({
      mapProps: { zoom: undefined },
      theme: createTheme({
        components: { [geoMapName]: { defaultProps: { zoom: 5 } } },
      }),
    });

    expect(map().getZoom()).toBe(5);
  });

  it("adds classes to its slots", async () => {
    await renderReady({
      mapProps: { classes: { root: "mine", map: "other" } },
    });

    expect(document.querySelector(`.${geoMapClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${geoMapClasses.map}`)).toHaveClass(
      "other"
    );
  });
});

describe("GeoMap accessibility", () => {
  it("has no violations", async () => {
    await renderReady();

    await expectNoA11yViolations();
  });

  it("has no violations with Leaflet's zoom buttons", async () => {
    await renderReady({ mapProps: { zoomControl: true } });

    await expectNoA11yViolations();
  });
});
