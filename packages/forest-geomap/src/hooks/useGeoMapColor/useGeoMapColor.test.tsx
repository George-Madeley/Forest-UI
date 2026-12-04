import {
  createTheme,
  Theme,
  ThemeProvider,
  useColorScheme,
} from "@mui/material/styles";
import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useGeoMapColor, {
  GeoMapColor,
  useGeoMapColorScheme,
} from "./useGeoMapColor";

/**
 * Renders the colour hooks in a theme.
 *
 * @param color - The colour to resolve.
 * @param theme - The theme.
 * @returns The rendered hooks.
 */
function renderColor(color: GeoMapColor, theme: Theme = createTheme()) {
  /**
   * Wraps the hooks in the theme.
   *
   * @param props - The children.
   * @returns The children inside the theme.
   */
  function Wrapper(props: PropsWithChildren) {
    return <ThemeProvider theme={theme}>{props.children}</ThemeProvider>;
  }

  return renderHook(
    () => ({
      color: useGeoMapColor(color),
      scheme: useGeoMapColorScheme(),
      setMode: useColorScheme().setMode,
    }),
    { wrapper: Wrapper }
  );
}

/**
 * Creates a theme with CSS variables and light and dark schemes.
 *
 * @returns The theme.
 */
const dualTheme = () =>
  createTheme({
    cssVariables: { colorSchemeSelector: "class" },
    colorSchemes: { light: true, dark: true },
  });

/**
 * Makes the system prefer a dark colour scheme.
 */
function preferDark() {
  vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
    matches: query.includes("dark"),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

describe("useGeoMapColor", () => {
  it.each([
    "primary",
    "secondary",
    "error",
    "warning",
    "info",
    "success",
  ] as const)("resolves %s to the palette's main colour", (key) => {
    /** The theme. */
    const theme = createTheme();

    expect(renderColor(key, theme).result.current.color).toBe(
      theme.palette[key].main
    );
  });

  it.each(["#123456", "tomato", "rgb(1, 2, 3)", "var(--brand)"])(
    "passes the CSS colour %s through",
    (color) => {
      expect(renderColor(color).result.current.color).toBe(color);
    }
  );

  it("follows the theme's palette", () => {
    expect(
      renderColor(
        "primary",
        createTheme({ palette: { primary: { main: "#ff0000" } } })
      ).result.current.color
    ).toBe("#ff0000");
  });

  it("uses the dark palette of a dark theme", () => {
    /** A dark theme. */
    const theme = createTheme({ palette: { mode: "dark" } });
    /** The rendered hooks. */
    const { result } = renderColor("primary", theme);

    expect(result.current.scheme).toBe("dark");
    expect(result.current.color).toBe(theme.palette.primary.main);
    expect(result.current.color).not.toBe(createTheme().palette.primary.main);
  });

  it("follows the colour scheme the user selects", () => {
    /** The theme. */
    const theme = dualTheme();
    /** The rendered hooks. */
    const { result } = renderColor("primary", theme);
    expect(result.current.color).toBe(
      theme.colorSchemes.light?.palette.primary.main
    );

    act(() => result.current.setMode("dark"));

    expect(result.current.scheme).toBe("dark");
    expect(result.current.color).toBe(
      theme.colorSchemes.dark?.palette.primary.main
    );
  });

  it("follows the system colour scheme in system mode", () => {
    preferDark();
    /** The theme. */
    const theme = dualTheme();
    /** The rendered hooks. */
    const { result } = renderColor("primary", theme);

    act(() => result.current.setMode("system"));

    expect(result.current.scheme).toBe("dark");
    expect(result.current.color).toBe(
      theme.colorSchemes.dark?.palette.primary.main
    );
  });
});

describe("useGeoMapColorScheme", () => {
  it("returns the theme's mode without a colour scheme selector", () => {
    expect(renderColor("primary").result.current.scheme).toBe("light");
  });
});
