import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import getDots from "./getDots";

/** Default MUI theme. */
const theme = createTheme();

describe("getDots", () => {
  it("draws dots of the given colour, size and spacing", () => {
    expect(getDots(theme, "red", 3, 40)).toEqual({
      backgroundImage: "radial-gradient(circle 3px, red 3px, transparent 0)",
      backgroundSize: "40px 40px",
      backgroundRepeat: "repeat",
    });
  });

  it("defaults to 2px dots 30px apart", () => {
    /** The generated dots. */
    const dots = getDots(theme, "red");

    expect(dots.backgroundImage).toBe(
      "radial-gradient(circle 2px, red 2px, transparent 0)"
    );
    expect(dots.backgroundSize).toBe("30px 30px");
  });

  it("resolves a colour callback against the theme", () => {
    /** Callback colour that reads the theme. */
    const primary = vi.fn((t: typeof theme) => t.palette.primary.main);

    expect(getDots(theme, primary).backgroundImage).toContain(
      theme.palette.primary.main
    );
    expect(primary).toHaveBeenCalledWith(theme);
  });

  it("defaults to the secondary text colour at 10% opacity", () => {
    expect(getDots(theme).backgroundImage).toContain(
      theme.alpha(theme.palette.text.secondary, 0.1)
    );
  });

  it("uses the theme's CSS variables when it has them", () => {
    /** Theme with CSS variables. */
    const varsTheme = createTheme({ cssVariables: true });

    expect(getDots(varsTheme).backgroundImage).toContain("--mui-palette-text");
  });
});
