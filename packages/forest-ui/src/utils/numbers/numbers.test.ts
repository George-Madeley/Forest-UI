import { describe, expect, it } from "vitest";

import { clamp, toFixedDown, withUnits } from "./numbers";

describe("toFixedDown", () => {
  it("truncates instead of rounding", () => {
    expect(toFixedDown(1.239, 2)).toBe(1.23);
  });

  it("truncates negative numbers towards zero", () => {
    expect(toFixedDown(-1.239, 2)).toBe(-1.23);
  });

  it("absorbs floating-point error", () => {
    expect(toFixedDown(0.29, 2)).toBe(0.29);
  });

  it("drops the fraction with zero digits", () => {
    expect(toFixedDown(9.99, 0)).toBe(9);
  });
});

describe("clamp", () => {
  it.each([
    [-5, 0],
    [5, 5],
    [15, 10],
    [0, 0],
    [10, 10],
  ])("clamps %d to %d in [0, 10]", (value, expected) => {
    expect(clamp(value, 0, 10)).toBe(expected);
  });
});

describe("withUnits", () => {
  it("joins the value and unit with a space", () => {
    expect(withUnits({ val: 12.5, unit: "km" })).toBe("12.5 km");
  });

  it("fixes the decimal places when given", () => {
    expect(withUnits({ val: 12.5, unit: "km", fixed: 2 })).toBe("12.50 km");
  });
});
