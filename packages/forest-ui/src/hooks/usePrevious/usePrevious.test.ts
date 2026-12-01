import { describe, expect, it } from "vitest";

import { renderHook } from "../../../tests/utils/render";
import usePrevious from "./usePrevious";

/**
 * Renders the hook with a value that can be changed through `rerender`.
 *
 * @param initialValue - The first value.
 * @param reactStrictMode - Whether to render inside `StrictMode`.
 * @returns The render result.
 */
const renderPrevious = <T>(initialValue: T, reactStrictMode = false) =>
  renderHook(({ value }) => usePrevious(value), {
    initialProps: { value: initialValue },
    reactStrictMode,
  });

describe("usePrevious", () => {
  it("returns undefined on the first render", () => {
    expect(renderPrevious(1).result.current).toBeUndefined();
  });

  it("returns the value from before the last change", () => {
    /** The rendered hook. */
    const { result, rerender } = renderPrevious(1);

    rerender({ value: 2 });
    expect(result.current).toBe(1);

    rerender({ value: 3 });
    expect(result.current).toBe(2);
  });

  it("keeps the previous value when re-rendered with the same value", () => {
    /** The rendered hook. */
    const { result, rerender } = renderPrevious("a");

    rerender({ value: "b" });
    rerender({ value: "b" });

    expect(result.current).toBe("a");
  });

  it("compares by identity, so an equal new object counts as a change", () => {
    /** The first value. */
    const first = { id: 1 };
    /** The rendered hook. */
    const { result, rerender } = renderPrevious(first);

    rerender({ value: { id: 1 } });

    expect(result.current).toBe(first);
  });

  it("gives the same results in StrictMode, which renders twice", () => {
    /** The hook rendered in StrictMode. */
    const { result, rerender } = renderPrevious(1, true);

    expect(result.current).toBeUndefined();

    rerender({ value: 2 });
    expect(result.current).toBe(1);

    rerender({ value: 2 });
    expect(result.current).toBe(1);
  });
});
