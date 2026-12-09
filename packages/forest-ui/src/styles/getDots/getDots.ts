"use client";

import { CSSObject, Theme } from "@mui/material/styles";

/**
 * A dot colour: any CSS colour, or a function that picks one from the theme.
 */
export type DotsColor<TTheme extends Theme = Theme> =
  | string
  | ((theme: TTheme) => string);

/**
 * Generates a background of evenly spaced dots in a repeating grid.
 * @param theme - The theme used to resolve theme-dependent colors
 * @param color - The color of the dots. Defaults to the theme's secondary text
 * color at 10% opacity.
 * @param size - The radius of each dot, in pixels
 * @param spacing - The distance between the centres of neighbouring dots, in
 * pixels
 * @returns The styling for the dots
 */
export default function getDots<TTheme extends Theme = Theme>(
  theme: TTheme,
  color?: DotsColor<TTheme>,
  size = 2,
  spacing = 30
): Pick<CSSObject, "backgroundImage" | "backgroundSize" | "backgroundRepeat"> {
  /** The dot colour, resolved against `theme` if it is a callback. */
  const fill =
    typeof color === "function"
      ? color(theme)
      : (color ??
        theme.alpha((theme.vars ?? theme).palette.text.secondary, 0.1));

  return {
    backgroundImage: `radial-gradient(circle ${size}px, ${fill} ${size}px, transparent 0)`,
    backgroundSize: `${spacing}px ${spacing}px`,
    backgroundRepeat: "repeat",
  };
}
