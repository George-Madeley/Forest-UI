"use client";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

import useAppTheme from "../../hooks/useAppTheme";
import useSsr from "../../hooks/useSsr";

/**
 * Icon button that toggles the app theme between light and dark mode.
 *
 * Both icons are rendered and the theme's dark styles pick one, so with a CSS
 * variables theme the right icon shows from the first paint, before the mode
 * is known in JavaScript.
 *
 * @returns The toggle button, or `null` if the theme has only one color scheme.
 */
export default function ThemeSwitcher() {
  /** True during SSR and hydration, when the client theme mode is not yet known. */
  const isSsr = useSsr();

  /** Resolved light/dark mode, its setter, and whether the theme has both schemes. */
  const { themeMode, setThemeMode, isDualTheme } = useAppTheme();

  /**
   * Switches to the opposite of the mode on screen. The stored mode may be
   * `"system"`, so it cannot be flipped directly.
   */
  const toggleMode = () => {
    setThemeMode(themeMode === "dark" ? "light" : "dark");
  };

  /** Describes what the button switches to. */
  const label = isSsr
    ? "Switch mode"
    : `${themeMode === "dark" ? "Light" : "Dark"} mode`;

  return isDualTheme ? (
    <Tooltip enterDelay={1000} title={label}>
      <div>
        <IconButton aria-label={label} color="primary" onClick={toggleMode}>
          <DarkModeIcon
            sx={(theme) => theme.applyStyles("dark", { display: "none" })}
          />
          <LightModeIcon
            sx={(theme) => ({
              display: "none",
              ...theme.applyStyles("dark", { display: "inline-block" }),
            })}
          />
        </IconButton>
      </div>
    </Tooltip>
  ) : null;
}
