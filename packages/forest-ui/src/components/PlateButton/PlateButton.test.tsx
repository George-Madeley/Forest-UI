import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import PlateButton from "./PlateButton";
import plateButtonClasses, { plateButtonName } from "./plateButtonClasses";

/**
 * Gets the button.
 *
 * @returns The button.
 */
const button = () => screen.getByRole("button", { name: "Devices" });

/**
 * Gets the button's mesh background.
 *
 * @returns The computed background image.
 */
const mesh = () => getComputedStyle(button()).backgroundImage;

describe("PlateButton", () => {
  it("renders a contained button with the root class", () => {
    renderWithProviders(<PlateButton seed={0.3}>Devices</PlateButton>);

    expect(button()).toHaveClass(
      plateButtonClasses.root,
      "MuiButton-contained"
    );
  });

  it("calls onClick", async () => {
    /** Click callback. */
    const onClick = vi.fn();
    renderWithProviders(
      <PlateButton onClick={onClick} seed={0.3}>
        Devices
      </PlateButton>
    );

    await userEvent.click(button());

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("draws a mesh from the colour's palette", () => {
    /** The palette the mesh is built from. */
    const { palette } = createTheme();
    renderWithProviders(
      <PlateButton color="secondary" seed={0.3}>
        Devices
      </PlateButton>
    );

    expect(mesh()).toMatch(/^radial-gradient/);
    expect(button()).toHaveStyle({
      backgroundColor: palette.secondary.light,
      color: palette.secondary.contrastText,
    });
  });

  it("computes the shades of a colour outside the palette", () => {
    /** The shades MUI derives from the colour. */
    const shades = createTheme().palette.augmentColor({
      color: { main: "#00838f" },
    });
    renderWithProviders(
      <PlateButton color="#00838f" seed={0.3}>
        Devices
      </PlateButton>
    );

    expect(mesh()).toMatch(/^radial-gradient/);
    expect(button()).toHaveStyle({
      backgroundColor: shades.light,
      color: shades.contrastText,
    });
  });

  it("falls back to the primary colour for a colour it can't parse", () => {
    renderWithProviders(
      <PlateButton color="red" seed={0.3}>
        Devices
      </PlateButton>
    );

    expect(button()).toHaveStyle({
      backgroundColor: createTheme().palette.primary.light,
    });
  });

  it("uses the primary colour by default", () => {
    renderWithProviders(<PlateButton seed={0.3}>Devices</PlateButton>);

    expect(button()).toHaveStyle({
      backgroundColor: createTheme().palette.primary.light,
    });
  });

  it("keeps the mesh for a seed, and changes it with the seed", () => {
    /** The rendered button. */
    const { rerender } = renderWithProviders(
      <PlateButton seed={0.3}>Devices</PlateButton>
    );
    /** The mesh for the first seed. */
    const first = mesh();

    rerender(<PlateButton seed={0.3}>Devices</PlateButton>);
    expect(mesh()).toBe(first);

    rerender(<PlateButton seed={0.7}>Devices</PlateButton>);
    expect(mesh()).not.toBe(first);
  });

  it("renders the icon as a watermark", () => {
    renderWithProviders(
      <PlateButton icon={<svg data-testid="icon" />} seed={0.3}>
        Devices
      </PlateButton>
    );

    expect(screen.getByTestId("icon").parentElement).toHaveClass(
      "MuiButton-startIcon"
    );
    expect(screen.getByTestId("icon").parentElement).toHaveStyle({
      position: "absolute",
      opacity: "0.2",
    });
  });

  it("drops the mesh when disabled", () => {
    renderWithProviders(
      <PlateButton disabled seed={0.3}>
        Devices
      </PlateButton>
    );

    expect(button()).toBeDisabled();
    expect(mesh()).not.toMatch(/radial-gradient/);
  });

  it("shows a progress indicator while loading", () => {
    renderWithProviders(
      <PlateButton loading seed={0.3}>
        Devices
      </PlateButton>
    );

    expect(screen.getByRole("progressbar")).toBeInTheDocument();
    expect(button()).toBeDisabled();
  });

  it("names the progress indicator after the button while loading", () => {
    renderWithProviders(
      <>
        <PlateButton loading seed={0.3}>
          Devices
        </PlateButton>
        <PlateButton id="sites" loading seed={0.3}>
          Sites
        </PlateButton>
      </>
    );

    /** The two progress indicators. */
    const [devices, sites] = screen.getAllByRole("progressbar");
    expect(devices).toHaveAccessibleName("Devices");
    expect(sites).toHaveAccessibleName("Sites");
  });

  it("forwards the ref to the button", () => {
    /** Ref for the button. */
    const ref = createRef<HTMLButtonElement>();

    renderWithProviders(
      <PlateButton ref={ref} seed={0.3}>
        Devices
      </PlateButton>
    );

    expect(ref.current).toBe(button());
  });

  it("reads default props from the theme", () => {
    /** A theme that makes plate buttons use the error colour. */
    const theme = createTheme({
      components: {
        [plateButtonName]: { defaultProps: { color: "error" } },
      },
    });
    renderWithProviders(<PlateButton seed={0.3}>Devices</PlateButton>, {
      theme,
    });

    expect(button()).toHaveStyle({
      backgroundColor: theme.palette.error.light,
    });
  });

  it("keeps a random mesh across re-renders without a seed", () => {
    /** Random values that would give different meshes on each render. */
    const seeds = [0.3, 0.7];
    vi.spyOn(Math, "random").mockImplementation(() => seeds.shift() ?? 0.7);
    /** The rendered button. */
    const { rerender } = renderWithProviders(
      <PlateButton>Devices</PlateButton>
    );
    /** The mesh after the first render. */
    const first = mesh();

    rerender(<PlateButton>Devices</PlateButton>);

    expect(mesh()).toBe(first);
    vi.restoreAllMocks();
  });

  it("keeps the consumer's className", () => {
    renderWithProviders(
      <PlateButton className="mine" seed={0.3}>
        Devices
      </PlateButton>
    );

    expect(button()).toHaveClass(plateButtonClasses.root, "mine");
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <PlateButton classes={{ root: "mine" }} seed={0.3}>
        Devices
      </PlateButton>
    );

    expect(document.querySelector(`.${plateButtonClasses.root}`)).toHaveClass(
      "mine"
    );
  });
});

describe("PlateButton accessibility", () => {
  it("has no violations with an icon", async () => {
    renderWithProviders(
      <PlateButton icon={<svg />} seed={0.3}>
        Devices
      </PlateButton>
    );

    await expectNoA11yViolations();
  });

  it("has no violations while loading", async () => {
    renderWithProviders(
      <PlateButton loading seed={0.3}>
        Devices
      </PlateButton>
    );

    await expectNoA11yViolations();
  });
});
