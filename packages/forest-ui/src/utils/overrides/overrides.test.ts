import "./overrides";

import { describe, expect, it } from "vitest";

describe("String.prototype.toTitleCase", () => {
  it("capitalises the first letter of every word", () => {
    expect("hello big world".toTitleCase()).toBe("Hello Big World");
  });

  it("leaves the rest of each word unchanged", () => {
    expect("hELLO mcDonald".toTitleCase()).toBe("HELLO McDonald");
  });

  it("keeps the whitespace between words", () => {
    expect("  a\tb  ".toTitleCase()).toBe("  A\tB  ");
  });
});

describe("Object.explicitEntries, explicitValues and explicitKeys", () => {
  /** Object with mixed value types. */
  const obj = { a: 1, b: "two" };

  it("return the same as the built-in methods", () => {
    expect(Object.explicitEntries(obj)).toEqual(Object.entries(obj));
    expect(Object.explicitValues(obj)).toEqual(Object.values(obj));
    expect(Object.explicitKeys(obj)).toEqual(Object.keys(obj));
  });
});

describe("Object.merge", () => {
  it("lets b override a", () => {
    expect(Object.merge({ a: 1, b: 2 }, { b: 3 })).toEqual({ a: 1, b: 3 });
  });

  it("does not let an undefined value in b erase a value from a", () => {
    expect(Object.merge({ a: 1 }, { a: undefined })).toEqual({ a: 1 });
  });

  it("drops properties that are undefined in both", () => {
    expect(Object.merge({ a: undefined }, { b: undefined })).toEqual({});
  });

  it("keeps null, which is a defined value", () => {
    expect(Object.merge({ a: 1 }, { a: null })).toEqual({ a: null });
  });

  it("does not mutate its arguments", () => {
    /** First argument, checked afterwards for mutation. */
    const a = { a: 1, b: undefined };
    /** Second argument, checked afterwards for mutation. */
    const b = { b: 2 };

    Object.merge(a, b);

    expect(a).toEqual({ a: 1, b: undefined });
    expect(b).toEqual({ b: 2 });
  });
});

describe("Number.prototype.toFixedDown", () => {
  it("truncates instead of rounding", () => {
    expect((1.239).toFixedDown(2)).toBe(1.23);
  });

  it("truncates negative numbers towards zero", () => {
    expect((-1.239).toFixedDown(2)).toBe(-1.23);
  });

  it("absorbs floating-point error", () => {
    expect((0.29).toFixedDown(2)).toBe(0.29);
  });

  it("drops the fraction with zero digits", () => {
    expect((9.99).toFixedDown(0)).toBe(9);
  });
});

describe("Number.prototype.clamp", () => {
  it.each([
    [-5, 0],
    [5, 5],
    [15, 10],
    [0, 0],
    [10, 10],
  ])("clamps %d to %d in [0, 10]", (value, expected) => {
    expect(value.clamp(0, 10)).toBe(expected);
  });
});

describe("Number.withUnits", () => {
  it("joins the value and unit with a space", () => {
    expect(Number.withUnits({ val: 12.5, unit: "km" })).toBe("12.5 km");
  });

  it("fixes the decimal places when given", () => {
    expect(Number.withUnits({ val: 12.5, unit: "km", fixed: 2 })).toBe(
      "12.50 km"
    );
  });
});

describe("non-enumerability", () => {
  it("hides the helpers from for...in loops and Object.keys", () => {
    /** Keys a for...in loop visits on a string, a number and an object. */
    const visited: string[] = [];
    for (const key in Object("ab")) visited.push(key);
    for (const key in Object(1)) visited.push(key);
    for (const key in {}) visited.push(key);

    expect(visited).toEqual(["0", "1"]);
    expect(Object.keys(Object)).not.toContain("merge");
    expect(Object.keys(Number)).not.toContain("withUnits");
  });
});
