import { describe, expect, it, vi } from "vitest";

import LabelEnumCollection, {
  EnumDetails,
  IndexedLabelEnumCollection,
} from "./labelEnumCollection";

/** Details of a small string-valued enum, in declaration order. */
const details: EnumDetails<"b" | "a" | "c">[] = [
  { key: "Beta", value: "b", label: "Beta" },
  { key: "Alpha", value: "a", label: "Alpha" },
  { key: "Gamma", value: "c", label: "Gamma" },
];

/**
 * Creates an indexed collection of {@link details}.
 *
 * @returns The collection.
 */
const create = (): IndexedLabelEnumCollection<"b" | "a" | "c"> =>
  LabelEnumCollection.from(details);

describe("LabelEnumCollection", () => {
  it("indexes the details by value and keeps their order", () => {
    /** The collection under test. */
    const labels = create();

    expect(labels.a.label).toBe("Alpha");
    expect(labels.size).toBe(3);
    expect(labels.values.map(({ value }) => value)).toEqual(["b", "a", "c"]);
    expect([...labels]).toEqual(details);
  });

  it("indexes numeric values", () => {
    /** Collection keyed by numbers. */
    const labels = LabelEnumCollection.from([
      { key: "One", value: 1, label: "One" },
    ]);

    expect(labels[1].label).toBe("One");
  });

  it("is frozen, along with its details", () => {
    /** The collection under test. */
    const labels = create();

    expect(Object.isFrozen(labels)).toBe(true);
    expect(Object.isFrozen(labels.values)).toBe(true);
    expect(Object.isFrozen(labels.a)).toBe(true);
  });

  it("copies its input, so later changes to it don't leak in", () => {
    /** Mutable input. */
    const input = [{ key: "A", value: "a", label: "A" }];
    /** Collection created from the input. */
    const labels = LabelEnumCollection.from(input);

    input[0].label = "changed";

    expect(labels.a.label).toBe("A");
  });

  it("rejects duplicate values", () => {
    expect(() =>
      LabelEnumCollection.from([
        { key: "A", value: "x", label: "A" },
        { key: "B", value: "x", label: "B" },
      ])
    ).toThrow(TypeError);
  });

  it.each(["map", "size", "values", "constructor"])(
    "rejects the value %j, which clashes with a collection property",
    (value) => {
      expect(() =>
        LabelEnumCollection.from([{ key: "K", value, label: "L" }])
      ).toThrow(TypeError);
    }
  );

  it("forEach, map and filter pass the detail, index and all values", () => {
    /** The collection under test. */
    const labels = create();
    /** Callback that records its arguments. */
    const callback = vi.fn();

    labels.forEach(callback);

    expect(callback).toHaveBeenCalledWith(details[0], 0, labels.values);
    expect(labels.map(({ key }, index) => `${index}:${key}`)).toEqual([
      "0:Beta",
      "1:Alpha",
      "2:Gamma",
    ]);
    expect(labels.filter(({ value }) => value !== "a")).toHaveLength(2);
  });

  it("toSorted sorts by value by default without changing the collection", () => {
    /** The collection under test. */
    const labels = create();

    expect(labels.toSorted().map(({ value }) => value)).toEqual([
      "a",
      "b",
      "c",
    ]);
    expect(labels.values.map(({ value }) => value)).toEqual(["b", "a", "c"]);
  });

  it("toSorted sorts numbers numerically", () => {
    /** Collection whose string order differs from its numeric order. */
    const labels = LabelEnumCollection.from([
      { key: "Ten", value: 10, label: "Ten" },
      { key: "Two", value: 2, label: "Two" },
    ]);

    expect(labels.toSorted().map(({ value }) => value)).toEqual([2, 10]);
  });

  it("toSorted accepts a comparator", () => {
    expect(
      create()
        .toSorted((a, b) => b.label.localeCompare(a.label))
        .map(({ label }) => label)
    ).toEqual(["Gamma", "Beta", "Alpha"]);
  });

  describe("withOverrides", () => {
    it("returns a new collection with only the given labels changed", () => {
      /** The original collection. */
      const labels = create();
      /** The collection with one label overridden. */
      const updated = labels.withOverrides({ a: "First" });

      expect(updated.a).toEqual({ key: "Alpha", value: "a", label: "First" });
      expect(updated.b).toEqual(labels.b);
      expect(labels.a.label).toBe("Alpha");
    });

    it("rejects unknown values", () => {
      /** Overrides built at runtime, which excess-property checks can't see. */
      const overwrites = Object.fromEntries([["z", "Zed"]]);

      expect(() => create().withOverrides(overwrites)).toThrow(TypeError);
    });

    it("rejects labels that aren't strings", () => {
      /** Overrides built at runtime with a numeric label. */
      const overwrites = Object.fromEntries([["a", 1]]);

      expect(() => create().withOverrides(overwrites)).toThrow(TypeError);
    });
  });
});
