import { createTheme, Theme } from "@mui/material/styles";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import appThemeContext, {
  AppThemeContext,
} from "../../contexts/appThemeContext";
import ThemeSwitcher, { ThemeSwitcherProps } from "./ThemeSwitcher";
import themeSwitcherClasses from "./themeSwitcherClasses";

/**
 * Renders the switcher with the given theme-mode controls.
 *
 * @param controls - Overrides for the theme-mode controls.
 * @param props - Props of the switcher.
 * @param theme - The theme to render in.
 * @returns The mode setter.
 */
const renderSwitcher = (
  controls: Partial<AppThemeContext> = {},
  props: ThemeSwitcherProps = {},
  theme?: Theme
) => {
  /** The theme-mode controls. */
  const value = {
    themeMode: "light",
    setThemeMode: vi.fn(),
    isDualTheme: true,
    ...controls,
  } satisfies AppThemeContext;
  renderWithProviders(
    <appThemeContext.Provider value={value}>
      <ThemeSwitcher {...props} />
    </appThemeContext.Provider>,
    { theme }
  );
  return value.setThemeMode;
};

describe("ThemeSwitcher", () => {
  it.each([
    ["light", "Dark mode", "dark"],
    ["dark", "Light mode", "light"],
  ] as const)(
    "in %s mode offers %s and switches to %s",
    async (themeMode, label, next) => {
      /** The mode setter. */
      const setThemeMode = renderSwitcher({ themeMode });

      await userEvent.click(screen.getByRole("button", { name: label }));

      expect(setThemeMode).toHaveBeenCalledExactlyOnceWith(next);
    }
  );

  it("passes props to the button, with the root class", () => {
    /** Ref to the button. */
    const ref = createRef<HTMLButtonElement>();
    renderSwitcher({}, { className: "mine", "aria-label": "Theme", ref });

    /** The button. */
    const button = screen.getByRole("button", { name: "Theme" });
    expect(button).toHaveClass(themeSwitcherClasses.root, "mine");
    expect(ref.current).toBe(button);
  });

  it("shows a given aria-label in the tooltip too", async () => {
    renderSwitcher({}, { "aria-label": "Theme" });

    await userEvent.hover(screen.getByRole("button", { name: "Theme" }));

    // The tooltip opens after its 1 s enterDelay, findByRole's default timeout.
    expect(
      await screen.findByRole("tooltip", {}, { timeout: 3000 })
    ).toHaveTextContent("Theme");
  });

  it("runs onClick first, which can cancel the switch", async () => {
    /** The mode setter. */
    const setThemeMode = renderSwitcher(
      {},
      {
        /**
         * Cancels the switch.
         *
         * @param event - The click event.
         * @returns Nothing.
         */
        onClick: (event) => event.preventDefault(),
      }
    );

    await userEvent.click(screen.getByRole("button", { name: "Dark mode" }));

    expect(setThemeMode).not.toHaveBeenCalled();
  });

  it("reads default props from the theme", () => {
    renderSwitcher(
      {},
      {},
      createTheme({
        components: {
          ForestThemeSwitcher: { defaultProps: { color: "secondary" } },
        },
      })
    );

    expect(screen.getByRole("button")).toHaveClass(
      "MuiIconButton-colorSecondary"
    );
  });

  it("shows the label in a tooltip", async () => {
    renderSwitcher({ themeMode: "dark" });

    await userEvent.hover(screen.getByRole("button"));

    expect(
      await screen.findByRole("tooltip", {}, { timeout: 2000 })
    ).toHaveTextContent("Light mode");
  });

  it("renders nothing for a theme with one colour scheme", () => {
    renderSwitcher({ isDualTheme: false });

    expect(screen.queryByRole("button")).toBeNull();
  });

  it("renders a neutral label on the server, before the mode is known", () => {
    /** The server-rendered markup. */
    const html = renderToString(
      <appThemeContext.Provider
        value={{ themeMode: "dark", setThemeMode: vi.fn(), isDualTheme: true }}
      >
        <ThemeSwitcher />
      </appThemeContext.Provider>
    );

    expect(html).toContain('aria-label="Switch mode"');
  });

  it("renders both icons on the server, for the theme's CSS to pick one", () => {
    /** The server-rendered markup. */
    const html = renderToString(
      <appThemeContext.Provider
        value={{ themeMode: "dark", setThemeMode: vi.fn(), isDualTheme: true }}
      >
        <ThemeSwitcher />
      </appThemeContext.Provider>
    );

    expect(html).toContain('data-testid="DarkModeIcon"');
    expect(html).toContain('data-testid="LightModeIcon"');
  });

  it.each([
    ["light", "DarkModeIcon", "LightModeIcon"],
    ["dark", "LightModeIcon", "DarkModeIcon"],
  ] as const)("in %s mode shows only the %s", (mode, shown, hidden) => {
    localStorage.setItem("mui-mode", mode);
    renderWithProviders(
      <appThemeContext.Provider
        value={{ themeMode: mode, setThemeMode: vi.fn(), isDualTheme: true }}
      >
        <ThemeSwitcher />
      </appThemeContext.Provider>,
      {
        theme: createTheme({
          cssVariables: { colorSchemeSelector: "class" },
          colorSchemes: { light: true, dark: true },
        }),
      }
    );

    expect(screen.getByTestId(shown)).toBeVisible();
    expect(screen.getByTestId(hidden)).not.toBeVisible();
  });

  it("adds classes to its slots", () => {
    renderSwitcher({}, { classes: { root: "mine" } });

    expect(document.querySelector(`.${themeSwitcherClasses.root}`)).toHaveClass(
      "mine"
    );
  });
});

describe("ThemeSwitcher accessibility", () => {
  it("has no violations", async () => {
    renderSwitcher();

    await expectNoA11yViolations();
  });

  it("has no violations with the tooltip shown", async () => {
    renderSwitcher({ themeMode: "dark" });
    await userEvent.hover(screen.getByRole("button"));
    await screen.findByRole("tooltip", {}, { timeout: 2000 });

    await expectNoA11yViolations();
  });
});
