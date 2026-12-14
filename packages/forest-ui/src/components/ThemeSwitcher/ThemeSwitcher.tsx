"use client";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import { styled, useThemeProps } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import { MouseEvent, Ref } from "react";

import useAppTheme from "../../hooks/useAppTheme";
import useSsr from "../../hooks/useSsr";
import { mergeClasses } from "../../utils/classes";
import themeSwitcherClasses, {
  ThemeSwitcherClasses,
  themeSwitcherName,
} from "./themeSwitcherClasses";

/**
 * Props of `ThemeSwitcher`: those of the `IconButton`, which it passes on.
 */
export interface ThemeSwitcherProps extends Omit<
  IconButtonProps,
  "children" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<ThemeSwitcherClasses>;
  /**
   * Ref to the button.
   */
  ref?: Ref<HTMLButtonElement>;
  /**
   * Runs before the mode switches; call `event.preventDefault()` to keep the
   * current mode.
   */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

/**
 * The themed toggle button.
 */
const ThemeSwitcherRoot = styled(IconButton, {
  name: themeSwitcherName,
  slot: "root",
})({});

/**
 * Icon button that toggles the app theme between light and dark mode.
 *
 * Both icons are rendered and the theme's dark styles pick one, so with a CSS
 * variables theme the right icon shows from the first paint, before the mode
 * is known in JavaScript.
 *
 * @param inProps - Props of the button.
 * @returns The toggle button, or `null` if the theme has only one color scheme.
 */
export default function ThemeSwitcher(inProps: ThemeSwitcherProps) {
  /** Props merged with the theme's default props for `ForestThemeSwitcher`. */
  const themedProps: ThemeSwitcherProps = useThemeProps({
    props: inProps,
    name: themeSwitcherName,
  });
  /** Props this component handles; `buttonProps` go to the button. */
  const {
    className,
    classes: classesProp,
    onClick,
    ...buttonProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(themeSwitcherClasses, classesProp);

  /** True during SSR and hydration, when the client theme mode is not yet known. */
  const isSsr = useSsr();

  /** Resolved light/dark mode, its setter, and whether the theme has both schemes. */
  const { themeMode, setThemeMode, isDualTheme } = useAppTheme();

  /**
   * Switches to the opposite of the mode on screen, after the consumer's
   * `onClick`. The stored mode may be `"system"`, so it cannot be flipped
   * directly.
   *
   * @param event - The click event.
   */
  const toggleMode = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    setThemeMode(themeMode === "dark" ? "light" : "dark");
  };

  /** Describes what the button switches to; a consumer's `aria-label` wins. */
  const label =
    buttonProps["aria-label"] ??
    (isSsr ? "Switch mode" : `${themeMode === "dark" ? "Light" : "Dark"} mode`);

  return isDualTheme ? (
    <Tooltip enterDelay={1000} title={label}>
      <div>
        <ThemeSwitcherRoot
          aria-label={label}
          color="primary"
          {...buttonProps}
          className={[classes.root, className].filter(Boolean).join(" ")}
          onClick={toggleMode}
        >
          <DarkModeIcon
            sx={(theme) => theme.applyStyles("dark", { display: "none" })}
          />
          <LightModeIcon
            sx={(theme) => ({
              display: "none",
              ...theme.applyStyles("dark", { display: "inline-block" }),
            })}
          />
        </ThemeSwitcherRoot>
      </div>
    </Tooltip>
  ) : null;
}
