import { createTheme } from "@mui/material/styles";
import { latLng } from "leaflet";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  renderMap,
  RenderMapOptions,
  screen,
  waitFor,
} from "../../../tests/utils/render";
import GeoMapCoordinates, { GeoMapCoordinatesProps } from "./GeoMapCoordinates";
import geoMapCoordinatesClasses, {
  geoMapCoordinatesName,
} from "./geoMapCoordinatesClasses";

/**
 * Renders the readout in a map centred on London at zoom 10, and waits for it.
 *
 * @param props - Readout props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result, the Leaflet map and the readout's text.
 */
async function renderReadout(
  props: GeoMapCoordinatesProps = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(<GeoMapCoordinates {...props} />, options);

  /**
   * Returns the readout's root.
   *
   * @returns The root, or `null`.
   */
  const root = () =>
    rendered.container.querySelector(`.${geoMapCoordinatesClasses.root}`);

  /**
   * Returns the readout's text.
   *
   * @returns The text.
   */
  const text = () => root()?.textContent ?? "";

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

  await waitFor(() => expect(text()).not.toBe(""));
  return { ...rendered, root, text, map };
}

describe("GeoMapCoordinates", () => {
  it("shows the centre in decimal degrees and the zoom level", async () => {
    /** The rendered readout. */
    const { root } = await renderReadout();

    expect(
      root()?.querySelector(`.${geoMapCoordinatesClasses.position}`)
    ).toHaveTextContent("51.5000 N, 0.1200 W");
    expect(
      root()?.querySelector(`.${geoMapCoordinatesClasses.zoom}`)
    ).toHaveTextContent("Zoom 10");
  });

  it.each([
    ["DDM", 4, "51°30.0000'N, 0°07.2000'W"],
    ["DMS", 4, "51°30'00\"N, 0°07'12\"W"],
    ["decimal", 2, "51.50 N, 0.12 W"],
    ["DDM", 2, "51°30.00'N, 0°07.20'W"],
  ] as const)(
    "shows %s with %i decimal places",
    async (format, decimalPlaces, expected) => {
      expect(
        (await renderReadout({ format, decimalPlaces, showZoom: false })).text()
      ).toBe(expected);
    }
  );

  it("follows the map as it moves and zooms", async () => {
    /** The rendered readout. */
    const { map, text } = await renderReadout();

    act(() => {
      map().setView([48.85, 2.35], 12);
    });

    await waitFor(() => expect(text()).toBe("48.8500 N, 2.3500 EZoom 12"));
  });

  it("wraps the longitude into -180 to 180", async () => {
    /** The rendered readout. */
    const { map, text } = await renderReadout(
      { showZoom: false },
      { mapProps: { maxBounds: false } }
    );

    act(() => {
      map().setView([0, 190], 10);
    });

    await waitFor(() => expect(text()).toBe("0.0000 N, 170.0000 W"));
  });

  it("follows the pointer with source cursor, and returns to the centre when it leaves", async () => {
    /** The rendered readout. */
    const { map, text } = await renderReadout({
      source: "cursor",
      showZoom: false,
    });

    act(() => {
      map().fire("mousemove", { latlng: latLng(51.6, -0.2) });
    });
    await waitFor(() => expect(text()).toBe("51.6000 N, 0.2000 W"));

    act(() => {
      map().fire("mouseout");
    });
    await waitFor(() => expect(text()).toBe("51.5000 N, 0.1200 W"));
  });

  it("ignores the pointer by default", async () => {
    /** The rendered readout. */
    const { map, text } = await renderReadout({ showZoom: false });

    act(() => {
      map().fire("mousemove", { latlng: latLng(51.6, -0.2) });
    });
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(text()).toBe("51.5000 N, 0.1200 W");
  });

  it("hides the zoom level, or labels it as given", async () => {
    expect(
      (await renderReadout({ showZoom: false }))
        .root()
        ?.querySelector(`.${geoMapCoordinatesClasses.zoom}`)
    ).toBeNull();

    expect(
      (await renderReadout({ zoomLabel: "Z" }))
        .root()
        ?.querySelector(`.${geoMapCoordinatesClasses.zoom}`)
    ).toHaveTextContent("Z 10");
  });

  it("formats the position with the given formatter, after wrapping", async () => {
    /** Formats a position. */
    const formatter = vi.fn(() => "formatted");
    /** The rendered readout. */
    const { map, text } = await renderReadout(
      { formatter, showZoom: false },
      { mapProps: { maxBounds: false } }
    );
    expect(text()).toBe("formatted");

    act(() => {
      map().setView([10, 200], 10);
    });

    await waitFor(() =>
      expect(formatter).toHaveBeenLastCalledWith(10, expect.closeTo(-160, 9))
    );
  });

  it("passes the formatter longitudes in range exactly as they are", async () => {
    /** Formats a position as its raw numbers. */
    const formatter = vi.fn((lat: number, lng: number) => `${lat}|${lng}`);
    /** The rendered readout, centred on [51.5, -0.12]. */
    const { text } = await renderReadout({ formatter, showZoom: false });

    expect(text()).toBe(`51.5|${-0.12}`);
  });

  it("sits in the bottom-left corner by default", async () => {
    /** The rendered readout. */
    const { root } = await renderReadout();

    expect(root()?.closest(".leaflet-bottom.leaflet-left")).not.toBeNull();
  });

  it("applies className and sx to the root", async () => {
    /** The rendered readout. */
    const { root } = await renderReadout({
      className: "mine",
      sx: { margin: "7px" },
    });

    expect(root()).toHaveClass("mine");
    expect(root()).toHaveStyle({ margin: "7px" });
  });

  it("reads default props from the theme", async () => {
    await renderReadout(
      {},
      {
        theme: createTheme({
          components: {
            [geoMapCoordinatesName]: { defaultProps: { zoomLabel: "Niveau" } },
          },
        }),
      }
    );

    expect(screen.getByText("Niveau 10")).toBeInTheDocument();
  });

  it("adds classes to its slots", async () => {
    await renderReadout({ classes: { root: "mine", position: "other" } });

    expect(
      document.querySelector(`.${geoMapCoordinatesClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${geoMapCoordinatesClasses.position}`)
    ).toHaveClass("other");
  });
});

describe("GeoMapCoordinates accessibility", () => {
  it("has no violations", async () => {
    await renderReadout();

    await expectNoA11yViolations();
  });

  it("has no violations without the zoom level", async () => {
    await renderReadout({ showZoom: false });

    await expectNoA11yViolations();
  });

  it("passes other props and the ref to the root", async () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    await renderReadout({ className: "mine", id: "own-root", ref });
    /** The root. */
    const root = document.getElementById("own-root");

    expect(root).toHaveClass(geoMapCoordinatesClasses.root, "mine");
    expect(ref.current).toBe(root);
  });
});
