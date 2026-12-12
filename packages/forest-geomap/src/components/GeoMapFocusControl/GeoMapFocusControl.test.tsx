import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  renderMap,
  RenderMapOptions,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import GeoMapFocusControl, {
  GeoMapFocusControlProps,
} from "./GeoMapFocusControl";
import geoMapFocusControlClasses, {
  geoMapFocusControlName,
} from "./geoMapFocusControlClasses";

/**
 * Renders the control for device "van" and waits for its button.
 *
 * @param props - Control props.
 * @param options - Options for {@link renderMap}.
 * @returns The render result and the button.
 */
async function renderFocus(
  props: Partial<GeoMapFocusControlProps> = {},
  options: RenderMapOptions = {}
) {
  /** The rendered map. */
  const rendered = renderMap(
    <GeoMapFocusControl
      deviceId="van"
      focusedIcon={<svg data-testid="focused" />}
      unfocusedIcon={<svg data-testid="unfocused" />}
      {...props}
    />,
    options
  );
  /** The button. */
  const button = await screen.findByRole("button", {
    name: props["aria-label"] ?? "Follow device",
  });
  return { ...rendered, button };
}

describe("GeoMapFocusControl", () => {
  it("follows the device, and stops following it", async () => {
    /** The rendered control. */
    const { button, geoMap } = await renderFocus();
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(button).toContainElement(screen.getByTestId("unfocused"));

    await userEvent.click(button);
    expect(geoMap().focus).toBe("van");
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(button).toContainElement(screen.getByTestId("focused"));

    await userEvent.click(button);
    expect(geoMap().focus).toBeNull();
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("switches from another followed device to this one", async () => {
    /** The rendered control. */
    const { button, geoMap } = await renderFocus();
    act(() => geoMap().setFocus("car"));
    expect(button).toHaveAttribute("aria-pressed", "false");

    await userEvent.click(button);

    expect(geoMap().focus).toBe("van");
  });

  it("shows when the device is followed from elsewhere", async () => {
    /** The rendered control. */
    const { button, geoMap } = await renderFocus();

    act(() => geoMap().setFocus("van"));

    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(button).toHaveClass("MuiIconButton-colorPrimary");
    expect(button.closest(`.${geoMapFocusControlClasses.root}`)).toHaveClass(
      geoMapFocusControlClasses.focused
    );
  });

  it("uses GPS icons by default", async () => {
    /** The rendered control. */
    const { button } = await renderFocus({
      focusedIcon: undefined,
      unfocusedIcon: undefined,
    });
    expect(
      button.querySelector("[data-testid='GpsNotFixedIcon']")
    ).not.toBeNull();

    await userEvent.click(button);

    expect(button.querySelector("[data-testid='GpsFixedIcon']")).not.toBeNull();
  });

  it("can be disabled", async () => {
    /** The rendered control. */
    const { button } = await renderFocus({ disabled: true });

    expect(button).toBeDisabled();
  });

  it("uses the given label", async () => {
    expect(
      (await renderFocus({ "aria-label": "Track van" })).button
    ).toBeInTheDocument();
  });

  it("sits in the bottom-left corner by default", async () => {
    /** The rendered control. */
    const { button } = await renderFocus();

    expect(button.closest(".leaflet-bottom.leaflet-left")).not.toBeNull();
  });

  it("applies the root and button classes, className and sx", async () => {
    /** The rendered control. */
    const { button } = await renderFocus({
      className: "mine",
      sx: { margin: "7px" },
    });
    /** The root. */
    const root = button.closest(`.${geoMapFocusControlClasses.root}`);

    expect(button).toHaveClass(geoMapFocusControlClasses.button);
    expect(root).toHaveClass("mine");
    expect(root).not.toHaveClass(geoMapFocusControlClasses.focused);
    expect(root).toHaveStyle({ margin: "7px" });
  });

  it("reads default props from the theme", async () => {
    /** The rendered control. */
    const { button } = await renderFocus(
      {},
      {
        theme: createTheme({
          components: {
            [geoMapFocusControlName]: {
              defaultProps: { position: "topright" },
            },
          },
        }),
      }
    );

    expect(button.closest(".leaflet-top.leaflet-right")).not.toBeNull();
  });

  it("adds classes to its slots", async () => {
    await renderFocus({ classes: { root: "mine", button: "other" } });

    expect(
      document.querySelector(`.${geoMapFocusControlClasses.root}`)
    ).toHaveClass("mine");
    expect(
      document.querySelector(`.${geoMapFocusControlClasses.button}`)
    ).toHaveClass("other");
  });
});

describe("GeoMapFocusControl accessibility", () => {
  it("has no violations when not following", async () => {
    await renderFocus();

    await expectNoA11yViolations();
  });

  it("has no violations while following", async () => {
    /** The rendered control. */
    const { button } = await renderFocus();
    await userEvent.click(button);

    await expectNoA11yViolations();
  });

  it("passes other props and the ref to the root", async () => {
    /** Ref to the root. */
    const ref = createRef<HTMLDivElement>();
    await renderFocus({ className: "mine", id: "own-root", ref });
    /** The root. */
    const root = document.getElementById("own-root");

    expect(root).toHaveClass(geoMapFocusControlClasses.root, "mine");
    expect(ref.current).toBe(root);
  });
});
