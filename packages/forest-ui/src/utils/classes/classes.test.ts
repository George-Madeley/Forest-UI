import { describe, expect, it } from "vitest";

import { mergeClasses } from "./classes";

/** Utility classes of a two-slot component. */
const utility = { root: "Forest-root", title: "Forest-title" };

describe("mergeClasses", () => {
  it("returns the utility classes without classes", () => {
    expect(mergeClasses(utility)).toBe(utility);
  });

  it("appends each given class to its slot's utility class", () => {
    expect(mergeClasses(utility, { title: "big" })).toEqual({
      root: "Forest-root",
      title: "Forest-title big",
    });
  });

  it("ignores empty classes and leaves the utility classes alone", () => {
    /** The merged classes. */
    const merged = mergeClasses(utility, { root: "" });

    expect(merged).toEqual(utility);
    expect(utility.root).toBe("Forest-root");
  });
});
