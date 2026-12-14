import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import useStableValue, { stableKey } from "./useStableValue";

describe("stableKey", () => {
  it("serialises values as JSON, with bigints as strings", () => {
    expect(stableKey({ id: 12n, name: "cam" })).toBe(
      '{"id":"12n","name":"cam"}'
    );
    expect(stableKey(undefined)).toBeUndefined();
  });

  it("ignores the order of plain objects' keys", () => {
    expect(stableKey({ b: 1, a: { d: 2, c: 3 } })).toBe(
      stableKey({ a: { c: 3, d: 2 }, b: 1 })
    );
    expect(stableKey([2, 1])).toBe("[2,1]");
  });
});

describe("useStableValue", () => {
  it("keeps the first object while its contents are unchanged", () => {
    /** The first value. */
    const first = { id: 1n, tags: ["a"] };
    /** The rendered hook. */
    const { result, rerender } = renderHook(
      ({ value }) => useStableValue(value),
      { initialProps: { value: first } }
    );

    rerender({ value: { id: 1n, tags: ["a"] } });
    expect(result.current).toBe(first);

    /** A value with other contents. */
    const changed = { id: 2n, tags: ["a"] };
    rerender({ value: changed });
    expect(result.current).toBe(changed);

    rerender({ value: { id: 2n, tags: ["a"] } });
    expect(result.current).toBe(changed);
  });

  it("compares by the given key", () => {
    /** The first value. */
    const first = { id: 1, updated: 100 };
    /** The rendered hook. */
    const { result, rerender } = renderHook(
      ({ value }) => useStableValue(value, (item) => String(item.id)),
      { initialProps: { value: first } }
    );

    rerender({ value: { id: 1, updated: 200 } });
    expect(result.current).toBe(first);
  });
});
