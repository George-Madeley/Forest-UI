import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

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
import GeoMapDrawControl, { GeoMapDrawControlProps } from "./GeoMapDrawControl";
import geoMapDrawControlClasses, {
  geoMapDrawControlName,
} from "./geoMapDrawControlClasses";

/**
 * Returns no bounds, for a shape registered only to delete its vertices.
 *
 * @returns `null`.
 */
const noBounds = () => null;

/**
 * Renders the control in a map and waits for its first button.
 *
 * @param props - Control props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result.
 */
async function renderDraw(
  props: GeoMapDrawControlProps = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(<GeoMapDrawControl {...props} />, options);
  await screen.findAllByRole("button");
  return rendered;
}

/**
 * Clicks a button. user-event clicks lack a pointerType, so Leaflet takes two
 * in a row for a touch double-tap and zooms the map itself.
 *
 * @param element - The button.
 */
const click = (element: HTMLElement) => {
  fireEvent.click(element);
};

/**
 * Gets a button by its label.
 *
 * @param name - The label.
 * @returns The button.
 */
const button = (name: string) => screen.getByRole("button", { name });

describe("GeoMapDrawControl", () => {
  it("offers the circle and polygon tools by default", async () => {
    await renderDraw({ showDeleteVertex: false });

    expect(
      screen.getAllByRole("button").map((element) => element.ariaLabel)
    ).toEqual(["Draw circle", "Draw polygon"]);
  });

  it("moves focus to the map when a tool is chosen, ready for its keys", async () => {
    /** The rendered control. */
    const { geoMap } = await renderDraw({ showDeleteVertex: false });

    click(button("Draw polygon"));

    expect(geoMap().map?.getContainer()).toHaveFocus();
  });

  it("chooses a tool, switches tools, and stops drawing", async () => {
    /** The rendered control. */
    const { geoMap } = await renderDraw();

    click(button("Draw circle"));
    expect(geoMap().drawMode).toBe("circle");
    expect(button("Draw circle")).toHaveAttribute("aria-pressed", "true");

    click(button("Draw polygon"));
    expect(geoMap().drawMode).toBe("polygon");
    expect(button("Draw circle")).toHaveAttribute("aria-pressed", "false");

    click(button("Draw polygon"));
    expect(geoMap().drawMode).toBeNull();
    expect(button("Draw polygon")).toHaveAttribute("aria-pressed", "false");
  });

  it("shows a tool chosen elsewhere", async () => {
    /** The rendered control. */
    const { geoMap } = await renderDraw();

    act(() => geoMap().setDrawMode("polygon"));

    expect(button("Draw polygon")).toHaveAttribute("aria-pressed", "true");
  });

  it("offers the given tools in order", async () => {
    await renderDraw({
      modes: ["rectangle", "polyline", "circle"],
      showDeleteVertex: false,
    });

    expect(
      screen.getAllByRole("button").map((element) => element.ariaLabel)
    ).toEqual(["Draw rectangle", "Draw line", "Draw circle"]);
  });

  it("deletes the selected vertex", async () => {
    /** Deletes a vertex. */
    const deleteVertex = vi.fn();
    /** The rendered control. */
    const { geoMap } = await renderDraw();
    geoMap().registerFeature({
      id: "zone",
      kind: "shape",
      getBounds: noBounds,
      deleteVertex,
    });
    expect(button("Delete selected point")).toBeDisabled();

    act(() => geoMap().setSelectedVertex({ shape: "zone", index: 1 }));
    await waitFor(() => expect(button("Delete selected point")).toBeEnabled());
    click(button("Delete selected point"));

    expect(deleteVertex).toHaveBeenCalledExactlyOnceWith(1);
    expect(button("Delete selected point")).toBeDisabled();
  });

  it("hides the delete vertex button when asked", async () => {
    await renderDraw({ showDeleteVertex: false });

    expect(
      screen.queryByRole("button", { name: "Delete selected point" })
    ).toBeNull();
  });

  it("shows a clear button only with onClear", async () => {
    await renderDraw();
    expect(screen.queryByRole("button", { name: "Clear shapes" })).toBeNull();

    /** Clear callback. */
    const onClear = vi.fn();
    await renderDraw({ onClear });
    click(button("Clear shapes"));

    expect(onClear).toHaveBeenCalledOnce();
  });

  it("disables every button", async () => {
    /** The rendered control. */
    const { geoMap } = await renderDraw({ disabled: true, onClear: vi.fn() });
    act(() => geoMap().setSelectedVertex({ shape: "zone", index: 0 }));

    for (const element of screen.getAllByRole("button"))
      expect(element).toBeDisabled();
  });

  it("uses the given labels and icons", async () => {
    await renderDraw({
      labels: { circle: "Kreis", deleteVertex: "Punkt löschen" },
      icons: { circle: <svg data-testid="circle" /> },
    });

    expect(button("Kreis")).toContainElement(screen.getByTestId("circle"));
    expect(button("Draw polygon")).toBeInTheDocument();
    expect(button("Punkt löschen")).toBeInTheDocument();
  });

  it("shows each label in a tooltip", async () => {
    await renderDraw();

    await userEvent.hover(
      button("Draw polygon").firstElementChild ?? button("Draw polygon")
    );

    expect(
      await screen.findByRole("tooltip", {}, { timeout: 2000 })
    ).toHaveTextContent("Draw polygon");
  });

  it("stacks the buttons vertically by default, or horizontally", async () => {
    /** The rendered control. */
    const { container, rerenderMap } = await renderDraw();
    /**
     * Returns the root element.
     *
     * @returns The root.
     */
    const root = () =>
      container.querySelector(`.${geoMapDrawControlClasses.root}`);
    expect(root()).toHaveStyle({ flexDirection: "column" });
    expect(container.querySelector(".MuiToggleButtonGroup-root")).toHaveClass(
      "MuiToggleButtonGroup-vertical"
    );

    rerenderMap(<GeoMapDrawControl orientation="horizontal" />);

    await waitFor(() => expect(root()).toHaveStyle({ flexDirection: "row" }));
    expect(container.querySelector(".MuiToggleButtonGroup-root")).toHaveClass(
      "MuiToggleButtonGroup-horizontal"
    );
  });

  it("sits in the top-left corner by default, with its classes", async () => {
    await renderDraw({
      className: "mine",
      sx: { margin: "7px" },
      onClear: vi.fn(),
    });
    /** The root. */
    const root = button("Draw circle").closest(
      `.${geoMapDrawControlClasses.root}`
    );

    expect(root?.closest(".leaflet-top.leaflet-left")).not.toBeNull();
    expect(root).toHaveClass("mine");
    expect(root).toHaveStyle({ margin: "7px" });
    expect(button("Draw circle")).toHaveClass(geoMapDrawControlClasses.button);
    expect(button("Delete selected point")).toHaveClass(
      geoMapDrawControlClasses.deleteVertex
    );
    expect(button("Clear shapes")).toHaveClass(geoMapDrawControlClasses.clear);
  });

  it("reads default props from the theme", async () => {
    await renderDraw(
      {},
      {
        theme: createTheme({
          components: {
            [geoMapDrawControlName]: {
              defaultProps: { modes: ["rectangle"], showDeleteVertex: false },
            },
          },
        }),
      }
    );

    expect(
      screen.getAllByRole("button").map((element) => element.ariaLabel)
    ).toEqual(["Draw rectangle"]);
  });

  it("adds classes to its slots", async () => {
    await renderDraw({ classes: { root: "mine", button: "other" } });

    expect(
      document.querySelector(`.${geoMapDrawControlClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${geoMapDrawControlClasses.button}`)
    ).toHaveClass("other");
  });
});

describe("GeoMapDrawControl accessibility", () => {
  it("has no violations with every button", async () => {
    await renderDraw({ onClear: vi.fn() });

    await expectNoA11yViolations();
  });

  it("has no violations with a tool chosen", async () => {
    await renderDraw();
    click(button("Draw polygon"));

    await expectNoA11yViolations();
  });

  it("has no violations when disabled", async () => {
    await renderDraw({ disabled: true });

    await expectNoA11yViolations();
  });

  it("passes other props and the ref to the root", async () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    await renderDraw({ className: "mine", id: "own-root", ref });
    /** The root. */
    const root = document.getElementById("own-root");

    expect(root).toHaveClass(geoMapDrawControlClasses.root, "mine");
    expect(ref.current).toBe(root);
  });
});
