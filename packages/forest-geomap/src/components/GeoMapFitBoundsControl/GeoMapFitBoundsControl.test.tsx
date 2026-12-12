import { createTheme } from "@mui/material/styles";
import { LatLngBounds, latLngBounds } from "leaflet";
import { createRef, ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderMap,
  RenderMapOptions,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import GeoMapRectangle from "../GeoMapRectangle";
import GeoMapFitBoundsControl, {
  GeoMapFitBoundsControlProps,
} from "./GeoMapFitBoundsControl";
import geoMapFitBoundsControlClasses, {
  geoMapFitBoundsControlName,
} from "./geoMapFitBoundsControlClasses";

/** A rectangle around central London. */
const rectangle = (
  <GeoMapRectangle
    bounds={[
      [51.4, -0.2],
      [51.6, 0],
    ]}
  />
);

/**
 * Returns bounds around a device in Paris.
 *
 * @returns The bounds.
 */
const deviceBounds = () => latLngBounds([48.85, 2.35], [48.85, 2.35]);

/**
 * Renders the control with a rectangle in a map, and spies on fitting.
 *
 * @param props - Control props.
 * @param options - Options for {@link renderMap}.
 * @param children - Other map children.
 * @returns The render result, the fit spy and the button.
 */
async function renderFit(
  props: GeoMapFitBoundsControlProps = {},
  options: RenderMapOptions = {},
  children: ReactNode = rectangle
) {
  /** The rendered map. */
  const rendered = renderMap(
    <>
      {children}
      <GeoMapFitBoundsControl {...props} />
    </>,
    options
  );
  await waitFor(() => expect(rendered.geoMap().map).not.toBeNull());
  /** The map. */
  const map = rendered.geoMap().map;
  if (!map) throw new Error("No map");
  /** Fits the view. */
  const fitBounds = vi.spyOn(map, "fitBounds");

  /**
   * Returns the bounds of a fit.
   *
   * @param call - Which fit.
   * @returns The bounds.
   */
  const fitted = (call = 0) => {
    /** The bounds passed. */
    const bounds = fitBounds.mock.calls[call][0];
    if (!(bounds instanceof LatLngBounds)) throw new Error("Not bounds");
    return bounds;
  };

  return { ...rendered, fitBounds, fitted };
}

describe("GeoMapFitBoundsControl", () => {
  it("fits the shapes into view with 20 pixels of padding up to zoom 16", async () => {
    /** The rendered control. */
    const { fitBounds, fitted } = await renderFit();

    await userEvent.click(
      await screen.findByRole("button", { name: "Fit to view" })
    );

    expect(fitted()).toEqual(latLngBounds([51.4, -0.2], [51.6, 0]));
    expect(fitBounds.mock.calls[0][1]).toEqual({
      padding: [20, 20],
      maxZoom: 16,
    });
  });

  it("fits with the given padding and zoom limit", async () => {
    /** The rendered control. */
    const { fitBounds } = await renderFit({ padding: 4, maxZoom: 12 });

    await userEvent.click(
      await screen.findByRole("button", { name: "Fit to view" })
    );

    expect(fitBounds.mock.calls[0][1]).toEqual({
      padding: [4, 4],
      maxZoom: 12,
    });
  });

  it("fits only the given kinds of feature", async () => {
    /** The rendered control. */
    const { fitted, geoMap } = await renderFit({ kinds: ["device"] });
    geoMap().registerFeature({
      id: "van",
      kind: "device",
      getBounds: deviceBounds,
    });

    await userEvent.click(
      await screen.findByRole("button", { name: "Fit to view" })
    );

    expect(fitted()).toEqual(deviceBounds());
  });

  it("does nothing when there is nothing to fit", async () => {
    /** The rendered control. */
    const { fitBounds } = await renderFit({}, {}, null);

    await userEvent.click(
      await screen.findByRole("button", { name: "Fit to view" })
    );

    expect(fitBounds).not.toHaveBeenCalled();
  });

  it.each([
    ["the default top-left corner", undefined, "right"],
    ["the top-right corner", "topright", "left"],
  ] as const)(
    "shows its label in a tooltip pointing into the map from %s",
    async (_name, position, placement) => {
      /** The default label. */
      const label = "Fit to view";
      await renderFit({ position });

      await userEvent.hover(await screen.findByRole("button", { name: label }));

      /** The tooltip. */
      const tooltip = await screen.findByRole("tooltip", {}, { timeout: 2000 });
      expect(tooltip).toHaveTextContent(label);
      expect(tooltip).toHaveAttribute(
        "data-popper-placement",
        expect.stringMatching(new RegExp(`^${placement}`))
      );
    }
  );

  it("shows a given label in its tooltip", async () => {
    await renderFit({ "aria-label": "Show all" });

    await userEvent.hover(
      await screen.findByRole("button", { name: "Show all" })
    );

    expect(
      await screen.findByRole("tooltip", {}, { timeout: 2000 })
    ).toHaveTextContent("Show all");
  });

  it("uses the given label and icon", async () => {
    await renderFit({
      "aria-label": "Show all",
      icon: <svg data-testid="icon" />,
    });

    expect(
      await screen.findByRole("button", { name: "Show all" })
    ).toContainElement(screen.getByTestId("icon"));
  });

  it("sits in the top-left corner by default", async () => {
    await renderFit();

    expect(
      (await screen.findByRole("button", { name: "Fit to view" })).closest(
        ".leaflet-top.leaflet-left"
      )
    ).not.toBeNull();
  });

  it("applies the root and button classes, className and sx", async () => {
    await renderFit({ className: "mine", sx: { margin: "7px" } });
    /** The button. */
    const button = await screen.findByRole("button", { name: "Fit to view" });
    /** The root. */
    const root = button.closest(`.${geoMapFitBoundsControlClasses.root}`);

    expect(button).toHaveClass(geoMapFitBoundsControlClasses.button);
    expect(root).toHaveClass("mine");
    expect(root).toHaveStyle({ margin: "7px" });
  });

  it("reads default props from the theme", async () => {
    /** The rendered control. */
    const { fitBounds } = await renderFit(
      {},
      {
        theme: createTheme({
          components: {
            [geoMapFitBoundsControlName]: { defaultProps: { maxZoom: 9 } },
          },
        }),
      }
    );

    await userEvent.click(
      await screen.findByRole("button", { name: "Fit to view" })
    );

    expect(fitBounds.mock.calls[0][1]).toMatchObject({ maxZoom: 9 });
  });

  it("adds classes to its slots", async () => {
    await renderFit({ classes: { root: "mine", button: "other" } });
    await screen.findByRole("button", { name: "Fit to view" });

    expect(
      document.querySelector(`.${geoMapFitBoundsControlClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${geoMapFitBoundsControlClasses.button}`)
    ).toHaveClass("other");
  });
});

describe("GeoMapFitBoundsControl accessibility", () => {
  it("has no violations", async () => {
    await renderFit();
    await screen.findByRole("button");

    await expectNoA11yViolations();
  });

  it("passes other props and the ref to the root", async () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    await renderFit({ className: "mine", id: "own-root", ref });
    /** The root. */
    const root = document.getElementById("own-root");

    expect(root).toHaveClass(geoMapFitBoundsControlClasses.root, "mine");
    expect(ref.current).toBe(root);
  });
});
