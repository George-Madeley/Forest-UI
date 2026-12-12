"use client";

import { CSSObject, Theme } from "@mui/material/styles";

/**
 * Options of {@link getThinScrollbar}.
 */
export interface ThinScrollbarOptions<TTheme extends Theme = Theme> {
  /**
   * Colour of the thumb: any CSS colour, or a function that picks one from
   * the theme. Defaults to the theme's secondary text colour at 40% opacity.
   */
  thumbColor?: string | ((theme: TTheme) => string);
  /**
   * Colour of the track.
   * @default "transparent"
   */
  trackColor?: string;
  /**
   * Width of a vertical scrollbar, and height of a horizontal one, in pixels,
   * where the browser lets it be set (WebKit browsers without
   * `scrollbar-width` support).
   * @default 8
   */
  size?: number;
}

/**
 * Styles an element's scrollbars thin, in the theme's colours: with
 * `scrollbar-width` and `scrollbar-color`, and the WebKit pseudo-elements for
 * browsers without them. Spread it into the `sx` or styles of the element
 * that scrolls.
 *
 * @param theme - The theme used to resolve the default colour.
 * @param options - See {@link ThinScrollbarOptions}.
 * @param options.thumbColor - Colour of the thumb.
 * @param options.trackColor - Colour of the track.
 * @param options.size - Size of the scrollbar, in pixels.
 * @returns The scrollbar styles.
 *
 * @example
 * ```tsx
 * <Box sx={(theme) => ({ overflow: "auto", ...getThinScrollbar(theme) })} />
 * ```
 */
export default function getThinScrollbar<TTheme extends Theme = Theme>(
  theme: TTheme,
  {
    thumbColor,
    trackColor = "transparent",
    size = 8,
  }: ThinScrollbarOptions<TTheme> = {}
): CSSObject {
  /** The thumb colour, resolved against `theme` if it is a callback. */
  const thumb =
    typeof thumbColor === "function"
      ? thumbColor(theme)
      : (thumbColor ??
        theme.alpha((theme.vars ?? theme).palette.text.secondary, 0.4));

  return {
    scrollbarWidth: "thin",
    scrollbarColor: `${thumb} ${trackColor}`,
    "&::-webkit-scrollbar": { width: size, height: size },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: thumb,
      borderRadius: size,
    },
    "&::-webkit-scrollbar-track": { backgroundColor: trackColor },
  };
}
