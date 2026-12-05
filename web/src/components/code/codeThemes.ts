import type { CSSProperties } from "react";
import {
  vs,
  vscDarkPlus,
} from "react-syntax-highlighter/dist/esm/styles/prism";

/**
 * A Prism theme with some token colours swapped.
 *
 * @param theme - The theme.
 * @param replacements - New colour of each old colour, written as in `theme`.
 * @returns The theme with the colours replaced.
 */
function recolor(
  theme: Record<string, CSSProperties>,
  replacements: Record<string, string>
): Record<string, CSSProperties> {
  return Object.fromEntries(
    Object.entries(theme).map(([selector, style]) => [
      selector,
      typeof style.color === "string" && style.color in replacements
        ? { ...style, color: replacements[style.color] }
        : style,
    ])
  );
}

/**
 * The light code theme: Prism's `vs`, with the token colours under 4.5:1 on
 * white darkened in the same hue.
 */
export const lightCodeTheme = recolor(vs, {
  "#36acaa": "#28817f",
  "#e90": "#a26800",
  "#2B91AF": "#257e98",
  "#ff0000": "#eb0000",
});

/**
 * The dark code theme: Prism's `vscDarkPlus`, with the colours under 4.5:1 on
 * its background lightened in the same hue.
 */
export const darkCodeTheme = recolor(vscDarkPlus, {
  "#808080": "#888888",
  "#db4c69": "#de5a75",
});
