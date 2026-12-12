import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  fireEvent,
  renderMap,
  RenderMapOptions,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import GeoMapZoomControl, { GeoMapZoomControlProps } from "./GeoMapZoomControl";
import geoMapZoomControlClasses, {
  geoMapZoomControlName,
} from "./geoMapZoomControlClasses";

/**
 * Renders the zoom control in a map at zoom 10 and waits for the map.
 *
 * @param props - Control props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result and the Leaflet map.
 */
async function renderZoom(
  props: GeoMapZoomControlProps = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(<GeoMapZoomControl {...props} />, options);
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

  return { ...rendered, map };
}

/**
 * Gets a zoom button.
 *
 * @param name - The button's label.
 * @returns The button.
 */
const button = (name: string) => screen.getByRole("button", { name });

describe("GeoMapZoomControl", () => {
  it("zooms in and out", async () => {
    /** The rendered control. */
    const { map } = await renderZoom();

    // user-event clicks lack a pointerType, so Leaflet takes two in a row for
    // a touch double-tap and zooms the map itself.
    fireEvent.click(await screen.findByRole("button", { name: "Zoom in" }));
    expect(map().getZoom()).toBe(11);

    fireEvent.click(button("Zoom out"));
    fireEvent.click(button("Zoom out"));
    expect(map().getZoom()).toBe(9);
  });

  it("disables zooming in at the map's maximum zoom", async () => {
    await renderZoom({}, { mapProps: { zoom: 18 } });

    await waitFor(() => expect(button("Zoom in")).toBeDisabled());
    expect(button("Zoom out")).toBeEnabled();
  });

  it("disables zooming out at the map's minimum zoom", async () => {
    await renderZoom({}, { mapProps: { zoom: 2 } });

    await waitFor(() => expect(button("Zoom out")).toBeDisabled());
    expect(button("Zoom in")).toBeEnabled();
  });

  it("follows changes to the map's zoom limits", async () => {
    /** The rendered control. */
    const { map } = await renderZoom();
    await screen.findByRole("button", { name: "Zoom in" });

    act(() => {
      map().setMaxZoom(10);
    });

    await waitFor(() => expect(button("Zoom in")).toBeDisabled());
  });

  it("follows zooming by other means", async () => {
    /** The rendered control. */
    const { map } = await renderZoom();
    await screen.findByRole("button", { name: "Zoom in" });

    act(() => {
      map().setZoom(18);
    });

    await waitFor(() => expect(button("Zoom in")).toBeDisabled());
  });

  it("shows each label in a tooltip", async () => {
    await renderZoom();

    await userEvent.hover(
      await screen.findByRole("button", { name: "Zoom in" })
    );

    expect(
      await screen.findByRole("tooltip", {}, { timeout: 2000 })
    ).toHaveTextContent("Zoom in");
  });

  it("uses the given labels and icons", async () => {
    await renderZoom({
      zoomInLabel: "Vergrößern",
      zoomOutLabel: "Verkleinern",
      zoomInIcon: <svg data-testid="in" />,
      zoomOutIcon: <svg data-testid="out" />,
    });

    expect(
      await screen.findByRole("button", { name: "Vergrößern" })
    ).toContainElement(screen.getByTestId("in"));
    expect(button("Verkleinern")).toContainElement(screen.getByTestId("out"));
  });

  it("sits in the top-left corner by default", async () => {
    await renderZoom();

    expect(
      (await screen.findByRole("button", { name: "Zoom in" })).closest(
        ".leaflet-top.leaflet-left"
      )
    ).not.toBeNull();
  });

  it("stacks the buttons vertically by default, or horizontally", async () => {
    /** The rendered control. */
    const { container, rerenderMap } = await renderZoom();
    await screen.findByRole("button", { name: "Zoom in" });
    /**
     * Returns the root element.
     *
     * @returns The root.
     */
    const root = () =>
      container.querySelector(`.${geoMapZoomControlClasses.root}`);
    expect(root()).toHaveStyle({ flexDirection: "column" });
    expect(container.querySelector(".MuiDivider-root")).not.toHaveClass(
      "MuiDivider-vertical"
    );

    rerenderMap(<GeoMapZoomControl orientation="horizontal" />);

    await waitFor(() => expect(root()).toHaveStyle({ flexDirection: "row" }));
    expect(container.querySelector(".MuiDivider-root")).toHaveClass(
      "MuiDivider-vertical"
    );
  });

  it("applies the root and button classes, className and sx", async () => {
    await renderZoom({ className: "mine", sx: { margin: "7px" } });
    /** The zoom in button. */
    const zoomIn = await screen.findByRole("button", { name: "Zoom in" });

    expect(zoomIn).toHaveClass(geoMapZoomControlClasses.button);
    expect(zoomIn.closest(`.${geoMapZoomControlClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(zoomIn.closest(`.${geoMapZoomControlClasses.root}`)).toHaveStyle({
      margin: "7px",
    });
  });

  it("reads default props from the theme", async () => {
    await renderZoom(
      {},
      {
        theme: createTheme({
          components: {
            [geoMapZoomControlName]: {
              defaultProps: { zoomInLabel: "In", position: "bottomright" },
            },
          },
        }),
      }
    );

    expect(
      (await screen.findByRole("button", { name: "In" })).closest(
        ".leaflet-bottom.leaflet-right"
      )
    ).not.toBeNull();
  });

  it("adds classes to its slots", async () => {
    await renderZoom({ classes: { root: "mine", button: "other" } });

    expect(
      document.querySelector(`.${geoMapZoomControlClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${geoMapZoomControlClasses.button}`)
    ).toHaveClass("other");
  });
});

describe("GeoMapZoomControl accessibility", () => {
  it("has no violations", async () => {
    await renderZoom();
    await screen.findByRole("button", { name: "Zoom in" });

    await expectNoA11yViolations();
  });

  it("has no violations at the maximum zoom, with zooming in disabled", async () => {
    await renderZoom({}, { mapProps: { zoom: 18 } });
    await waitFor(() => expect(button("Zoom in")).toBeDisabled());

    await expectNoA11yViolations();
  });

  it("passes other props and the ref to the root", async () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    await renderZoom({ className: "mine", id: "own-root", ref });
    /** The root. */
    const root = document.getElementById("own-root");

    expect(root).toHaveClass(geoMapZoomControlClasses.root, "mine");
    expect(ref.current).toBe(root);
  });
});
