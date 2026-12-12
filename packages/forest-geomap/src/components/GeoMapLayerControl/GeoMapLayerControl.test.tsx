import { createTheme } from "@mui/material/styles";
import { createRef, ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderMap,
  RenderMapOptions,
  screen,
  userEvent,
  waitFor,
  within,
} from "../../../tests/utils/render";
import GeoMapRasterLayer from "../GeoMapRasterLayer";
import GeoMapLayerControl, {
  GeoMapLayerControlProps,
} from "./GeoMapLayerControl";
import geoMapLayerControlClasses, {
  geoMapLayerControlName,
} from "./geoMapLayerControlClasses";

/** Two base layers and two overlays, one of them hidden. */
const layers = (
  <>
    <GeoMapRasterLayer name="streets" title="Streets" url="https://s/{z}.png" />
    <GeoMapRasterLayer
      name="satellite"
      title="Satellite"
      url="https://a/{z}.png"
    />
    <GeoMapRasterLayer
      base={false}
      name="roads"
      title="Roads"
      url="https://r/{z}.png"
    />
    <GeoMapRasterLayer
      base={false}
      defaultVisible={false}
      name="rail"
      title="Rail"
      url="https://t/{z}.png"
    />
  </>
);

/**
 * Renders the control with layers in a map, and opens its menu.
 *
 * @param props - Control props.
 * @param options - Options for {@link renderMap}.
 * @param children - The map's layers.
 * @returns The render result and the menu.
 */
async function openMenu(
  props: GeoMapLayerControlProps = {},
  options: RenderMapOptions = {},
  children: ReactNode = layers
) {
  /** The rendered map. */
  const rendered = renderMap(
    <>
      {children}
      <GeoMapLayerControl {...props} />
    </>,
    options
  );
  await userEvent.click(
    await screen.findByRole("button", { name: props["aria-label"] ?? "Layers" })
  );
  /** The menu. */
  const menu = await screen.findByRole("menu");
  return { ...rendered, menu };
}

/**
 * Gets a menu item's control.
 *
 * @param menu - The menu.
 * @param name - The layer's title.
 * @param role - `"radio"` for base layers, `"checkbox"` for overlays.
 * @returns The radio or checkbox.
 */
const control = (menu: HTMLElement, name: string, role: "radio" | "checkbox") =>
  within(within(menu).getByText(name).closest("li") ?? menu).getByRole(role, {
    hidden: true,
  });

describe("GeoMapLayerControl", () => {
  it("lists base layers and overlays under headings", async () => {
    /** The open menu. */
    const { menu } = await openMenu();

    expect(
      [...menu.querySelectorAll("li")].map((item) => item.textContent)
    ).toEqual([
      "Base layers",
      "Streets",
      "Satellite",
      "Overlays",
      "Roads",
      "Rail",
    ]);
  });

  it("marks the active base layer and switches to another", async () => {
    /** The open menu. */
    const { menu, geoMap } = await openMenu();
    expect(control(menu, "Streets", "radio")).toBeChecked();
    expect(control(menu, "Satellite", "radio")).not.toBeChecked();

    await userEvent.click(within(menu).getByText("Satellite"));

    expect(geoMap().baseLayer).toBe("satellite");
    expect(control(menu, "Satellite", "radio")).toBeChecked();
    expect(control(menu, "Streets", "radio")).not.toBeChecked();
  });

  it("shows which overlays are visible and toggles them", async () => {
    /** The open menu. */
    const { menu, geoMap } = await openMenu();
    expect(control(menu, "Roads", "checkbox")).toBeChecked();
    expect(control(menu, "Rail", "checkbox")).not.toBeChecked();

    await userEvent.click(within(menu).getByText("Rail"));
    await userEvent.click(within(menu).getByText("Roads"));

    await waitFor(() =>
      expect(
        Object.fromEntries(
          geoMap().layers.map(({ name, visible }) => [name, visible])
        )
      ).toMatchObject({ roads: false, rail: true })
    );
    expect(control(menu, "Rail", "checkbox")).toBeChecked();
    expect(control(menu, "Roads", "checkbox")).not.toBeChecked();
  });

  it("exposes the menu on its button", async () => {
    renderMap(
      <>
        {layers}
        <GeoMapLayerControl />
      </>
    );
    /** The button that opens the menu. */
    const button = await screen.findByRole("button", { name: "Layers" });
    expect(button).toHaveAttribute("aria-haspopup", "menu");
    expect(button).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(button);

    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(button).toHaveAttribute(
      "aria-controls",
      (await screen.findByRole("menu")).id
    );
  });

  it("announces the layers' state on their items", async () => {
    /** The open menu. */
    const { menu } = await openMenu();

    expect(
      within(menu).getByRole("menuitemradio", { name: "Streets" })
    ).toHaveAttribute("aria-checked", "true");
    expect(
      within(menu).getByRole("menuitemradio", { name: "Satellite" })
    ).toHaveAttribute("aria-checked", "false");
    expect(
      within(menu).getByRole("menuitemcheckbox", { name: "Roads" })
    ).toHaveAttribute("aria-checked", "true");
    expect(
      within(menu).getByRole("menuitemcheckbox", { name: "Rail" })
    ).toHaveAttribute("aria-checked", "false");
    expect(within(menu).queryByRole("radio")).toBeNull();
    expect(within(menu).queryByRole("checkbox")).toBeNull();
  });

  it("separates the sections with separators named by their headings", async () => {
    /** The open menu. */
    const { menu } = await openMenu({ overlaysLabel: <b>Extras</b> });

    expect(
      within(menu)
        .getAllByRole("separator")
        .map((separator) => separator.textContent)
    ).toEqual(["Base layers", "Extras"]);
    expect(
      within(menu).getByRole("separator", { name: "Base layers" })
    ).toBeInTheDocument();
    expect(
      within(menu).getByRole("separator", { name: "Extras" })
    ).toBeInTheDocument();
  });

  it("keeps the items' radios and checkboxes out of the tab order", async () => {
    /** The open menu. */
    const { menu } = await openMenu();

    for (const input of menu.querySelectorAll("input")) {
      expect(input.closest("[inert]")).not.toBeNull();
    }
  });

  it("leaves out a section without layers", async () => {
    /** The open menu. */
    const { menu } = await openMenu(
      {},
      {},
      <GeoMapRasterLayer
        name="streets"
        title="Streets"
        url="https://s/{z}.png"
      />
    );

    expect(within(menu).queryByText("Overlays")).toBeNull();
    expect(within(menu).getByText("Base layers")).toBeInTheDocument();
  });

  it("closes with Escape", async () => {
    await openMenu();

    await userEvent.keyboard("{Escape}");

    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("uses the given headings, label and icon", async () => {
    /** The open menu. */
    const { menu } = await openMenu({
      baseLayersLabel: "Karten",
      overlaysLabel: "Ebenen",
      "aria-label": "Kartenebenen",
      icon: <svg data-testid="icon" />,
    });

    expect(within(menu).getByText("Karten")).toBeInTheDocument();
    expect(within(menu).getByText("Ebenen")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Kartenebenen", hidden: true })
    ).toContainElement(screen.getByTestId("icon"));
  });

  it("sits in the top-right corner by default, with its classes", async () => {
    /** The open menu. */
    const { menu } = await openMenu({
      className: "mine",
      sx: { margin: "7px" },
    });
    /** The button. */
    const button = screen.getByRole("button", { name: "Layers", hidden: true });
    /** The root. */
    const root = button.closest(`.${geoMapLayerControlClasses.root}`);

    expect(button.closest(".leaflet-top.leaflet-right")).not.toBeNull();
    expect(button).toHaveClass(geoMapLayerControlClasses.button);
    expect(root).toHaveClass("mine");
    expect(root).toHaveStyle({ margin: "7px" });
    expect(menu.closest(`.${geoMapLayerControlClasses.menu}`)).not.toBeNull();
  });

  it("reads default props from the theme", async () => {
    /** The open menu. */
    const { menu } = await openMenu(
      {},
      {
        theme: createTheme({
          components: {
            [geoMapLayerControlName]: {
              defaultProps: { baseLayersLabel: "Maps" },
            },
          },
        }),
      }
    );

    expect(within(menu).getByText("Maps")).toBeInTheDocument();
  });

  it("adds classes to its slots", async () => {
    await openMenu({ classes: { root: "mine", menu: "other" } });

    expect(
      document.querySelector(`.${geoMapLayerControlClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${geoMapLayerControlClasses.menu}`)
    ).toHaveClass("other");
  });
});

describe("GeoMapLayerControl accessibility", () => {
  it("has no violations when closed", async () => {
    renderMap(
      <>
        {layers}
        <GeoMapLayerControl />
      </>
    );
    await screen.findByRole("button", { name: "Layers" });

    await expectNoA11yViolations();
  });

  it("has no violations with the menu open", async () => {
    await openMenu();

    await expectNoA11yViolations();
  });

  it("passes other props and the ref to the root", async () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    await openMenu({ className: "mine", id: "own-root", ref });
    /** The root. */
    const root = document.getElementById("own-root");

    expect(root).toHaveClass(geoMapLayerControlClasses.root, "mine");
    expect(ref.current).toBe(root);
  });
});
