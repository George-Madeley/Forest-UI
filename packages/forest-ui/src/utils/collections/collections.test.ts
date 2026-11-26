import { describe, expect, it } from "vitest";

import { mapProperties } from "./collections";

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
