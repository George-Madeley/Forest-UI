import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  fireEvent,
  renderMap,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import GeoMapProvider from "../../providers/GeoMapProvider";
import GeoMap from "../GeoMap";
import GeoMapControl, {
  GeoMapControlPosition,
  getControlTooltipPlacement,
} from "./GeoMapControl";
import geoMapControlClasses from "./geoMapControlClasses";

/**
 * Renders a control holding a button, and waits for the button.
 *
 * @param position - Where the control is placed.
 * @returns The render result and the button.
 */
async function renderControl(position?: GeoMapControlPosition) {
  /** The rendered map. */
  const rendered = renderMap(
    <GeoMapControl position={position}>
      <button type="button">Locate</button>
    </GeoMapControl>
  );
  /** The button. */
  const button = await screen.findByRole("button", { name: "Locate" });
  return { ...rendered, button };
}

describe("GeoMapControl", () => {
  it("gives the Leaflet container the root class", async () => {
    /** The rendered control. */
    const { button } = await renderControl();

    expect(button.parentElement).toHaveClass(geoMapControlClasses.root);
  });

  it("reads default props from the theme", async () => {
    renderMap(
      <GeoMapControl>
        <button type="button">Locate</button>
      </GeoMapControl>,
      {
        theme: createTheme({
          components: {
            ForestGeoMapControl: { defaultProps: { position: "bottomleft" } },
          },
        }),
      }
    );

    expect(
      (await screen.findByRole("button", { name: "Locate" })).closest(
        ".leaflet-bottom.leaflet-left"
      )
    ).not.toBeNull();
  });

  it("places its content in the top-right corner by default", async () => {
    /** The rendered control. */
    const { button } = await renderControl();

    expect(button.closest(".leaflet-top.leaflet-right")).not.toBeNull();
    expect(button.parentElement).toHaveClass("leaflet-control");
  });

  it.each([
    ["topleft", ".leaflet-top.leaflet-left"],
    ["bottomleft", ".leaflet-bottom.leaflet-left"],
    ["bottomright", ".leaflet-bottom.leaflet-right"],
    ["topcenter", ".leaflet-top.leaflet-center"],
    ["bottomcenter", ".leaflet-bottom.leaflet-center"],
    ["middleleft", ".leaflet-middle.leaflet-left"],
    ["middleright", ".leaflet-middle.leaflet-right"],
  ] as const)("places its content at %s", async (position, selector) => {
    /** The rendered control. */
    const { button } = await renderControl(position);

    expect(button.closest(selector)).not.toBeNull();
  });

  it("adds each edge container once, however many controls use it", async () => {
    /** The rendered map. */
    const { container } = renderMap(
      <>
        <GeoMapControl position="topcenter">One</GeoMapControl>
        <GeoMapControl position="topcenter">Two</GeoMapControl>
      </>
    );
    await screen.findByText("Two");

    expect(
      container.querySelectorAll(".leaflet-top.leaflet-center")
    ).toHaveLength(1);
    expect(
      container.querySelector(".leaflet-top.leaflet-center")
    ).toHaveTextContent("OneTwo");
  });

  it("keeps clicks and scrolls inside it from reaching the map", async () => {
    /** The rendered control. */
    const { button, geoMap } = await renderControl();
    /** The map. */
    const map = geoMap().map;
    if (!map) throw new Error("No map");
    /** Map click listener. */
    const onMapClick = vi.fn();
    /** Map container wheel listener. */
    const onWheel = vi.fn();
    map.on("click", onMapClick);
    map.getContainer().addEventListener("wheel", onWheel);

    fireEvent.click(button);
    fireEvent.wheel(button);

    expect(onMapClick).not.toHaveBeenCalled();
    expect(onWheel).not.toHaveBeenCalled();
  });

  it("keeps a double tap inside it from reaching the map", async () => {
    /** Click listener of the button. */
    const onClick = vi.fn();
    /** The rendered map. */
    const { geoMap } = renderMap(
      <GeoMapControl>
        <button onClick={onClick} type="button">
          Locate
        </button>
      </GeoMapControl>
    );
    /** The button. */
    const button = await screen.findByRole("button", { name: "Locate" });
    /** The map. */
    const map = geoMap().map;
    if (!map) throw new Error("No map");
    /** Map double-click listener. */
    const onMapDblclick = vi.fn();
    map.on("dblclick", onMapDblclick);

    // Two quick taps: clicks with detail 1, as on touch screens without
    // native dblclick, which Leaflet's double-tap emulation watches for.
    fireEvent.click(button, { detail: 1 });
    fireEvent.click(button, { detail: 1 });

    expect(onMapDblclick).not.toHaveBeenCalled();
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("moves when its position changes", async () => {
    /** The rendered control. */
    const { rerenderMap } = await renderControl();

    rerenderMap(
      <GeoMapControl position="bottomleft">
        <button type="button">Locate</button>
      </GeoMapControl>
    );

    await waitFor(() =>
      expect(
        screen
          .getByRole("button", { name: "Locate" })
          .closest(".leaflet-bottom.leaflet-left")
      ).not.toBeNull()
    );
    expect(document.querySelectorAll(".leaflet-control")).toHaveLength(2);
  });

  it("removes its control when unmounted", async () => {
    /** The rendered control. */
    const { rerenderMap, container } = await renderControl();
    /** Controls before unmounting, including the attribution. */
    const before = container.querySelectorAll(".leaflet-control").length;

    rerenderMap(null);

    await waitFor(() =>
      expect(container.querySelectorAll(".leaflet-control")).toHaveLength(
        before - 1
      )
    );
    expect(screen.queryByRole("button", { name: "Locate" })).toBeNull();
  });

  it("renders in place, outside the map, with none", () => {
    renderWithProviders(
      <GeoMapProvider>
        <GeoMap />
        <section aria-label="Toolbar">
          <GeoMapControl position="none">
            <button type="button">Locate</button>
          </GeoMapControl>
        </section>
      </GeoMapProvider>
    );

    /** The button. */
    const button = screen.getByRole("button", { name: "Locate" });
    expect(button.parentElement).toBe(
      screen.getByRole("region", { name: "Toolbar" })
    );
  });

  it("adds classes to its slots", async () => {
    renderMap(
      <GeoMapControl classes={{ root: "mine" }}>
        <button type="button">Locate</button>
      </GeoMapControl>
    );
    await screen.findByRole("button", { name: "Locate" });

    expect(document.querySelector(`.${geoMapControlClasses.root}`)).toHaveClass(
      "mine",
      "leaflet-control"
    );
  });

  it("keeps its content mounted when its classes change", async () => {
    /** The rendered map. */
    const { rerenderMap } = renderMap(
      <GeoMapControl classes={{ root: "one" }}>
        <input aria-label="Search" />
      </GeoMapControl>
    );
    /** The input, typed into before the class changes. */
    const input = await screen.findByRole("textbox", { name: "Search" });
    await userEvent.type(input, "abc");

    rerenderMap(
      <GeoMapControl classes={{ root: "two" }}>
        <input aria-label="Search" />
      </GeoMapControl>
    );

    await waitFor(() =>
      expect(
        document.querySelector(`.${geoMapControlClasses.root}`)
      ).toHaveClass("two")
    );
    expect(screen.getByRole("textbox", { name: "Search" })).toBe(input);
    expect(input).toHaveValue("abc");
  });
});

describe("getControlTooltipPlacement", () => {
  it.each([
    ["topleft", "horizontal", "bottom"],
    ["topcenter", "horizontal", "bottom"],
    ["bottomright", "horizontal", "top"],
    ["bottomcenter", "horizontal", "top"],
    ["topleft", "vertical", "right"],
    ["middleleft", "vertical", "right"],
    ["topright", "vertical", "left"],
    ["middleright", "vertical", "left"],
    ["none", "vertical", "right"],
  ] as const)(
    "points %s %s buttons' tooltips %s",
    (position, orientation, placement) => {
      expect(getControlTooltipPlacement(position, orientation)).toBe(placement);
    }
  );
});

describe("GeoMapControl accessibility", () => {
  it("has no violations on the map", async () => {
    await renderControl();

    await expectNoA11yViolations();
  });

  it("has no violations rendered in place, outside the map", async () => {
    renderWithProviders(
      <GeoMapProvider>
        <GeoMap />
        <section aria-label="Toolbar">
          <GeoMapControl position="none">
            <button type="button">Locate</button>
          </GeoMapControl>
        </section>
      </GeoMapProvider>
    );
    await screen.findByRole("button", { name: "Locate" });

    await expectNoA11yViolations();
  });
});
