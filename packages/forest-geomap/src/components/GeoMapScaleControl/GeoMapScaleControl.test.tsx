import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  renderMap,
  RenderMapOptions,
  screen,
  waitFor,
} from "../../../tests/utils/render";
import GeoMapScaleControl, {
  GeoMapScaleControlProps,
} from "./GeoMapScaleControl";
import geoMapScaleControlClasses, {
  geoMapScaleControlName,
} from "./geoMapScaleControlClasses";

/**
 * Renders the scale in a map over London and waits for its bars.
 *
 * @param props - Control props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result and helpers to read the bars.
 */
async function renderScale(
  props: GeoMapScaleControlProps = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(<GeoMapScaleControl {...props} />, options);

  /**
   * Returns the bars' labels and widths in whole pixels.
   *
   * @returns The bars.
   */
  const bars = () =>
    [
      ...rendered.container.querySelectorAll<HTMLElement>(
        `.${geoMapScaleControlClasses.bar}`
      ),
    ].map((bar) => [bar.textContent, Math.round(parseFloat(bar.style.width))]);

  await waitFor(() => expect(bars()).not.toEqual([]));
  return { ...rendered, bars };
}

describe("GeoMapScaleControl", () => {
  // At zoom 10 over London, 100 pixels cover about 9.5 km, or 5.9 miles.
  it("shows a metric bar rounded down to 5 km by default", async () => {
    expect((await renderScale()).bars()).toEqual([["5 km", 53]]);
  });

  it("shows an imperial bar", async () => {
    expect((await renderScale({ unit: "imperial" })).bars()).toEqual([
      ["5 mi", 85],
    ]);
  });

  it("shows both bars, metric first", async () => {
    expect((await renderScale({ unit: "both" })).bars()).toEqual([
      ["5 km", 53],
      ["5 mi", 85],
    ]);
  });

  it("uses metres and feet for short distances", async () => {
    expect(
      (await renderScale({ unit: "both" }, { mapProps: { zoom: 18 } })).bars()
    ).toEqual([
      ["30 m", 81],
      ["100 ft", 82],
    ]);
  });

  it("fits the bar within maxWidth", async () => {
    expect((await renderScale({ maxWidth: 200 })).bars()).toEqual([
      ["10 km", 105],
    ]);
  });

  it("follows the map's zoom", async () => {
    /** The rendered scale. */
    const { bars, geoMap } = await renderScale();

    act(() => {
      geoMap().map?.setZoom(18);
    });

    await waitFor(() => expect(bars()).toEqual([["30 m", 81]]));
  });

  it("sits in the bottom-left corner by default", async () => {
    await renderScale();

    expect(
      screen.getByText("5 km").closest(".leaflet-bottom.leaflet-left")
    ).not.toBeNull();
  });

  it("applies the root class, className and sx", async () => {
    await renderScale({ className: "mine", sx: { margin: "7px" } });
    /** The root. */
    const root = screen
      .getByText("5 km")
      .closest(`.${geoMapScaleControlClasses.root}`);

    expect(root).toHaveClass("mine");
    expect(root).toHaveStyle({ margin: "7px" });
  });

  it("reads default props from the theme", async () => {
    expect(
      (
        await renderScale(
          {},
          {
            theme: createTheme({
              components: {
                [geoMapScaleControlName]: {
                  defaultProps: { unit: "imperial" },
                },
              },
            }),
          }
        )
      ).bars()
    ).toEqual([["5 mi", 85]]);
  });

  it("adds classes to its slots", async () => {
    await renderScale({ classes: { root: "mine", bar: "other" } });

    expect(
      document.querySelector(`.${geoMapScaleControlClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${geoMapScaleControlClasses.bar}`)
    ).toHaveClass("other");
  });
});

describe("GeoMapScaleControl accessibility", () => {
  it("has no violations with both bars shown", async () => {
    await renderScale({ unit: "both" });

    await expectNoA11yViolations();
  });

  it("passes other props and the ref to the root", async () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    await renderScale({ className: "mine", id: "own-root", ref });
    /** The root. */
    const root = document.getElementById("own-root");

    expect(root).toHaveClass(geoMapScaleControlClasses.root, "mine");
    expect(ref.current).toBe(root);
  });
});
