import { createTheme } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

import getMesh from "./getMesh";

/** Default MUI theme. */
const theme = createTheme();

/**
 * Extracts the colour of each radial gradient in a mesh, in order.
 *
 * @param backgroundImage - The mesh's `backgroundImage`.
 * @returns The seven gradient colours.
 */
const gradientColors = (backgroundImage: unknown) =>
  [...String(backgroundImage).matchAll(/%, (\S+) 0px/g)].map(
    ([, color]) => color
  );

describe("getMesh", () => {
  it("returns the background size, position and seven radial gradients", () => {
    /** The generated mesh. */
    const mesh = getMesh(theme, ["red"], 0.5);

    expect(mesh.backgroundSize).toBe("100% 100%");
    expect(mesh.backgroundPosition).toEqual(expect.any(String));
    expect(gradientColors(mesh.backgroundImage)).toEqual(Array(7).fill("red"));
  });

  it("is deterministic for a given seed", () => {
    /** Colours to pick from. */
    const colors = ["red", "green", "blue", "yellow"];

    expect(getMesh(theme, colors, 0.37)).toEqual(getMesh(theme, colors, 0.37));
  });

  it("picks a colour per gradient from the fractional part of seed × n", () => {
    /** Colours to pick from. */
    const colors = ["c0", "c1", "c2", "c3"];

    // seed 0.3: fractions 0.3, 0.6, 0.9, 0.2, 0.5, 0.8, 0.1 → indexes 1 2 3 0 2 3 0
    expect(gradientColors(getMesh(theme, colors, 0.3).backgroundImage)).toEqual(
      ["c1", "c2", "c3", "c0", "c2", "c3", "c0"]
    );
  });

  it("resolves colour callbacks against the theme", () => {
    /** Callback colour that reads the theme. */
    const primary = vi.fn((t: typeof theme) => t.palette.primary.main);

    expect(
      gradientColors(getMesh(theme, [primary], 0.5).backgroundImage)
    ).toEqual(Array(7).fill(theme.palette.primary.main));
    expect(primary).toHaveBeenCalledWith(theme);
  });

  it("uses Math.random without a seed", () => {
    /** Spy that pins the random seed. */
    const random = vi.spyOn(Math, "random").mockReturnValue(0.3);

    expect(getMesh(theme, ["a", "b", "c"])).toEqual(
      getMesh(theme, ["a", "b", "c"], 0.3)
    );
    expect(random).toHaveBeenCalledOnce();
  });

  it("gives whole-number seeds different meshes", () => {
    /** Colours to pick from. */
    const colors = ["c0", "c1", "c2", "c3", "c4"];
    /** The meshes for seeds 1 to 5. */
    const meshes = [1, 2, 3, 4, 5].map(
      (seed) => getMesh(theme, colors, seed).backgroundImage
    );

    expect(new Set(meshes).size).toBeGreaterThan(1);
    expect(getMesh(theme, colors, 2)).toEqual(getMesh(theme, colors, 2));
  });

  it.each([-0.5, 42.25, Infinity, NaN])(
    "picks a defined colour for every gradient with the seed %s",
    (seed) => {
      expect(
        gradientColors(getMesh(theme, ["c0", "c1"], seed).backgroundImage)
      ).toEqual(Array(7).fill(expect.stringMatching(/^c[01]$/)));
    }
  );
});
