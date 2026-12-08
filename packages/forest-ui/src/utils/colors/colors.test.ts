import { describe, expect, it } from "vitest";

import {
  blendColors,
  colorHue,
  distinctHues,
  hueColor,
  seededColor,
} from "./colors";

/**
 * Measures the angle between two hues around the colour wheel.
 *
 * @param a - First hue.
 * @param b - Second hue.
 * @returns The shorter angle between them.
 */
const distance = (a: number, b: number) =>
  Math.min(Math.abs(a - b) % 360, 360 - (Math.abs(a - b) % 360));

/** Eight device IDs. */
const devices = Array.from({ length: 8 }, (_, index) => `device-${index}`);

describe("distinctHues", () => {
  it("gives the same hues every time", () => {
    expect(distinctHues(devices)).toEqual(distinctHues(devices));
  });

  it("gives the same hues whatever the order of the seeds", () => {
    expect(distinctHues(devices)).toEqual(distinctHues(devices.toReversed()));
  });

  it("keeps every pair of hues at least the minimum apart while there's room", () => {
    /** The assigned hues of as many seeds as always fit 45 degrees apart. */
    const hues = [...distinctHues(devices.slice(0, 4)).values()];
    for (const [index, hue] of hues.entries()) {
      for (const other of hues.slice(index + 1)) {
        expect(distance(hue, other)).toBeGreaterThanOrEqual(45);
      }
    }
  });

  it("keeps clear of reserved hues", () => {
    /** The assigned hues. */
    const hues = distinctHues(devices.slice(0, 4), {
      reserved: [0, 120],
      minSeparation: 30,
    });
    for (const hue of hues.values()) {
      expect(distance(hue, 0)).toBeGreaterThanOrEqual(30);
      expect(distance(hue, 120)).toBeGreaterThanOrEqual(30);
    }
  });

  it("gives duplicate seeds one hue", () => {
    expect(distinctHues(["a", "a", "b"]).size).toBe(2);
  });

  it("still gives every seed a hue when they can't all be apart", () => {
    /** More seeds than fit 45 degrees apart. */
    const many = Array.from({ length: 12 }, (_, index) => `seed-${index}`);
    /** The assigned hues. */
    const hues = distinctHues(many);
    expect(hues.size).toBe(12);
    for (const hue of hues.values()) {
      expect(hue).toBeGreaterThanOrEqual(0);
      expect(hue).toBeLessThan(360);
    }
  });
});

describe("colorHue", () => {
  it.each([
    ["#ff0000", 29],
    ["#00ff00", 142],
    ["#0000ff", 264],
  ])("gets the OKLCH hue of %s", (color, hue) => {
    expect(colorHue(color)).toBe(hue);
  });

  it("reads rgb(), hsl() and color() notations", () => {
    expect(colorHue("rgb(255, 0, 0)")).toBe(29);
    expect(colorHue("hsl(0, 100%, 50%)")).toBe(29);
    expect(colorHue("color(srgb 1 0 0)")).toBe(29);
  });
});

describe("hueColor", () => {
  it("builds an OKLCH colour with the default lightness and chroma", () => {
    expect(hueColor(200)).toBe("oklch(0.6 0.2 200)");
  });

  it("uses the given lightness and chroma", () => {
    expect(hueColor(200, { lightness: 0.8, chroma: 0.1 })).toBe(
      "oklch(0.8 0.1 200)"
    );
  });
});

describe("seededColor", () => {
  it("picks the same colour for the same seed", () => {
    expect(seededColor("alice")).toBe(seededColor("alice"));
  });

  it("picks different colours for different seeds", () => {
    expect(seededColor("alice")).not.toBe(seededColor("bob"));
  });

  it("uses hue 0 without a seed", () => {
    expect(seededColor(undefined)).toBe("hsl(0 70% 50% / 1)");
  });

  it("uses the given saturation, lightness and opacity", () => {
    expect(
      seededColor(undefined, { saturation: 40, lightness: 30, alpha: 0.5 })
    ).toBe("hsl(0 40% 30% / 0.5)");
  });
});

describe("blendColors", () => {
  it("returns the first colour at weight 0 and the second at 1", () => {
    expect(blendColors("#ff0000", "#0000ff", 0)).toBe("rgb(255, 0, 0)");
    expect(blendColors("#ff0000", "#0000ff", 1)).toBe("rgb(0, 0, 255)");
  });

  it("mixes the channels in between", () => {
    expect(blendColors("#000000", "#ffffff", 0.5)).toBe("rgb(128, 128, 128)");
  });

  it("clamps the weight", () => {
    expect(blendColors("#ff0000", "#0000ff", 2)).toBe("rgb(0, 0, 255)");
    expect(blendColors("#ff0000", "#0000ff", -1)).toBe("rgb(255, 0, 0)");
  });

  it("mixes the alpha", () => {
    expect(blendColors("rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 1)", 0.25)).toBe(
      "rgba(0, 0, 0, 0.25)"
    );
  });

  it("mixes colours in different notations", () => {
    expect(blendColors("hsl(0, 100%, 50%)", "rgb(0, 0, 255)", 0.5)).toBe(
      "rgb(128, 0, 128)"
    );
  });
});
