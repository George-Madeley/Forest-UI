import "./overrides";

import { describe, expect, it } from "vitest";

describe("@forest/ui/overrides", () => {
  it("installs the string and number helpers", () => {
    expect("hello world".toTitleCase()).toBe("Hello World");
    expect((1.239).toFixedDown(2)).toBe(1.23);
    expect((15).clamp(0, 10)).toBe(10);
    expect(Number.withUnits({ val: 12.5, unit: "km", fixed: 2 })).toBe(
      "12.50 km"
    );
  });

  it("installs the object helpers", () => {
    /** Object with mixed value types. */
    const obj = { a: 1, b: "two" };

    expect(Object.explicitEntries(obj)).toEqual(Object.entries(obj));
    expect(Object.explicitValues(obj)).toEqual(Object.values(obj));
    expect(Object.explicitKeys(obj)).toEqual(Object.keys(obj));
    expect(Object.merge({ a: 1 }, { a: undefined, b: 2 })).toEqual({
      a: 1,
      b: 2,
    });
  });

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
