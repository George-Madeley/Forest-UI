import { createTheme } from "@mui/material/styles";
import { describe, expect, it } from "vitest";

import getThinScrollbar from "./getThinScrollbar";

/** The default theme. */
const theme = createTheme();

describe("getThinScrollbar", () => {
  it("styles a thin scrollbar in the theme's secondary text colour", () => {
    /** The thumb colour by default. */
    const thumb = theme.alpha(theme.palette.text.secondary, 0.4);

    expect(getThinScrollbar(theme)).toEqual({
      scrollbarWidth: "thin",
      scrollbarColor: `${thumb} transparent`,
      "&::-webkit-scrollbar": { width: 8, height: 8 },
      "&::-webkit-scrollbar-thumb": { backgroundColor: thumb, borderRadius: 8 },
      "&::-webkit-scrollbar-track": { backgroundColor: "transparent" },
    });
  });

  it("takes the colours and size, resolving a colour from the theme", () => {
    /** The styles. */
    const styles = getThinScrollbar(theme, {
      /**
       * Picks the primary colour.
       *
       * @param t - The theme.
       * @returns The colour.
       */
      thumbColor: (t) => t.palette.primary.main,
      trackColor: "#eee",
      size: 4,
    });

    expect(styles.scrollbarColor).toBe(`${theme.palette.primary.main} #eee`);
    expect(styles["&::-webkit-scrollbar"]).toEqual({ width: 4, height: 4 });
  });
});
