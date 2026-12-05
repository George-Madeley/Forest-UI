import { describe, expect, it } from "vitest";

import {
  explicitEntries,
  explicitKeys,
  explicitValues,
  mapProperties,
  mergeDefined,
} from "./collections";

describe("mapProperties", () => {
  it("maps keys and values", () => {
    expect(
      mapProperties({ a: 1, b: 2 }, ([key, value]) => [
        key.toUpperCase(),
        value * 10,
      ])
    ).toEqual({ A: 10, B: 20 });
  });

  it("omits properties for which the mapper returns null", () => {
    expect(
      mapProperties({ keep: 1, drop: 2 }, ([key, value]) =>
        key === "drop" ? null : [key, value]
      )
    ).toEqual({ keep: 1 });
  });

  it("returns an empty object for an empty input", () => {
    expect(mapProperties({}, (entry) => entry)).toEqual({});
  });

  it("lets a later entry overwrite an earlier one mapped to the same key", () => {
    expect(
      mapProperties({ a: 1, b: 2 }, ([, value]) => ["same", value])
    ).toEqual({ same: 2 });
  });

  it("ignores symbol keys and does not mutate the input", () => {
    /** Symbol-keyed property that Object.entries skips. */
    const hidden = Symbol("hidden");
    /** Input object, checked afterwards for mutation. */
    const input = { a: 1, [hidden]: 2 };

    expect(mapProperties(input, ([key, value]) => [key, value + 1])).toEqual({
      a: 2,
    });
    expect(input).toEqual({ a: 1, [hidden]: 2 });
  });
});

describe("explicitEntries, explicitValues and explicitKeys", () => {
  /** Object with mixed value types. */
  const obj = { a: 1, b: "two" };

  it("return the same as the built-in methods", () => {
    expect(explicitEntries(obj)).toEqual(Object.entries(obj));
    expect(explicitValues(obj)).toEqual(Object.values(obj));
    expect(explicitKeys(obj)).toEqual(Object.keys(obj));
  });
});

describe("mergeDefined", () => {
  it("lets b override a", () => {
    expect(mergeDefined({ a: 1, b: 2 }, { b: 3 })).toEqual({ a: 1, b: 3 });
  });

  it("does not let an undefined value in b erase a value from a", () => {
    expect(mergeDefined({ a: 1 }, { a: undefined })).toEqual({ a: 1 });
  });

  it("drops properties that are undefined in both", () => {
    expect(mergeDefined({ a: undefined }, { b: undefined })).toEqual({});
  });

  it("keeps null, which is a defined value", () => {
    expect(mergeDefined({ a: 1 }, { a: null })).toEqual({ a: null });
  });

  it("does not mutate its arguments", () => {
    /** First argument, checked afterwards for mutation. */
    const a = { a: 1, b: undefined };
    /** Second argument, checked afterwards for mutation. */
    const b = { b: 2 };

    mergeDefined(a, b);

    expect(a).toEqual({ a: 1, b: undefined });
    expect(b).toEqual({ b: 2 });
  });
});
