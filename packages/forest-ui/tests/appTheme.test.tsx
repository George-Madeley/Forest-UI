import { createTheme, Theme } from "@mui/material/styles";
import { PropsWithChildren } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import useAppTheme from "../src/hooks/useAppTheme";
import AppThemeProvider from "../src/providers/AppThemeProvider";
import { act, render, renderHook } from "./utils/render";

/** A theme with light and dark colour schemes, switched by class. */
const dualTheme = createTheme({
  cssVariables: { colorSchemeSelector: "class" },
  colorSchemes: { light: true, dark: true },
});

/**
 * Makes the system prefer a dark or light colour scheme.
 *
 * @param dark - Whether the system prefers dark.
 */
const preferDark = (dark: boolean) => {
  vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
    matches: dark && query.includes("prefers-color-scheme: dark"),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
};

/**
 * Renders `useAppTheme` inside the provider.
 *
 * @param options - The theme, nonce and window.
 * @param options.theme - The theme; light and dark by default.
 * @param options.nonce - The CSP nonce.
 * @param options.appWindow - The window to render into.
 * @returns The hook's result.
 */
const renderAppTheme = (
  options: { theme?: Theme; nonce?: string; appWindow?: Window } = {}
) => {
  /**
   * Provides the app theme.
   *
   * @param props - The children.
   * @returns The children inside the provider.
   */
  const wrapper = (props: PropsWithChildren) => (
    <AppThemeProvider
      appWindow={options.appWindow}
      colorSchemeStorageKey="test-color-scheme"
      modeStorageKey="test-mode"
      nonce={options.nonce}
      theme={options.theme ?? dualTheme}
    >
      {props.children}
    </AppThemeProvider>
  );
  return renderHook(() => useAppTheme(), { wrapper }).result;
};

/**
 * Renders the provider as the server would, where the colour scheme script
 * is emitted.
 *
 * @param theme - The theme.
 * @returns The HTML.
 */
const renderThemeToString = (theme: Theme) =>
  renderToString(
    <AppThemeProvider
      colorSchemeStorageKey="test-color-scheme"
      modeStorageKey="test-mode"
      theme={theme}
    >
      <p>Inside</p>
    </AppThemeProvider>
  );

describe("useAppTheme with AppThemeProvider", () => {
  it.each([
    [false, "light"],
    [true, "dark"],
  ] as const)(
    "follows the system preference (dark: %s) until a mode is chosen",
    (dark, expected) => {
      preferDark(dark);

      expect(renderAppTheme().current.themeMode).toBe(expected);
    }
  );

  it("switches mode, stores it, and applies its class to the document", () => {
    preferDark(false);
    /** The hook's result. */
    const result = renderAppTheme();

    act(() => result.current.setThemeMode("dark"));

    expect(result.current.themeMode).toBe("dark");
    expect(localStorage.getItem("test-mode")).toBe("dark");
    expect(document.documentElement).toHaveClass("dark");
  });

  it("starts in the stored mode", () => {
    preferDark(false);
    localStorage.setItem("test-mode", "dark");

    expect(renderAppTheme().current.themeMode).toBe("dark");
  });

  it("returns to the system preference when set to null", () => {
    preferDark(true);
    /** The hook's result. */
    const result = renderAppTheme();
    act(() => result.current.setThemeMode("light"));

    act(() => result.current.setThemeMode(null));

    expect(result.current.themeMode).toBe("dark");
    expect(localStorage.getItem("test-mode")).toBe("system");
  });

  it("passes the stored mode to an updater function", () => {
    /** The hook's result. */
    const result = renderAppTheme();
    /** Updater that records the mode it was given. */
    const updater = vi.fn(() => "dark" as const);

    act(() => result.current.setThemeMode(updater));
    act(() => result.current.setThemeMode(updater));

    expect(updater).toHaveBeenNthCalledWith(1, "system");
    expect(updater).toHaveBeenNthCalledWith(2, "dark");
  });

  it.each([
    ["light and dark", dualTheme, true],
    ["one", createTheme(), false],
  ] as const)(
    "reports whether a theme with %s colour scheme(s) is dual",
    (_case, theme, expected) => {
      expect(renderAppTheme({ theme }).current.isDualTheme).toBe(expected);
    }
  );

  it.each([
    ["class", "classList.add"],
    ["data-app-scheme", "setAttribute('data-app-scheme', colorScheme)"],
  ])(
    "sets the %s colour scheme selector in the server render, as the theme does",
    (colorSchemeSelector, setter) => {
      expect(
        renderThemeToString(
          createTheme({
            cssVariables: { colorSchemeSelector },
            colorSchemes: { light: true, dark: true },
          })
        )
      ).toContain(setter);
    }
  );

  it.each([
    [
      "media",
      createTheme({ cssVariables: true, colorSchemes: { dark: true } }),
    ],
    ["no", createTheme()],
  ])(
    "renders no colour scheme script for a theme with %s selector",
    (_case, theme) => {
      expect(renderThemeToString(theme)).not.toContain("<script");
    }
  );

  it("stamps the nonce on Emotion's style tags", () => {
    renderAppTheme({ nonce: "abc123" });

    /** Emotion's style tags. */
    const styles = [...document.querySelectorAll("style[data-emotion]")];
    expect(styles.length).toBeGreaterThan(0);
    for (const style of styles) {
      expect(style).toHaveAttribute("nonce", "abc123");
    }
  });

  it("inserts styles into the given window's document", () => {
    /** An iframe whose window the app renders into. */
    const iframe = document.createElement("iframe");
    document.body.append(iframe);
    /** The iframe's window. */
    const appWindow = iframe.contentWindow as Window;

    render(
      <AppThemeProvider
        appWindow={appWindow}
        colorSchemeStorageKey="test-color-scheme"
        modeStorageKey="test-mode"
        theme={dualTheme}
      >
        <p>Inside</p>
      </AppThemeProvider>
    );

    expect(
      appWindow.document.head.querySelector("style[data-emotion]")
    ).not.toBeNull();
    iframe.remove();
  });
});
