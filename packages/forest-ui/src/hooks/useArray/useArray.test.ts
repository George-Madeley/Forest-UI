import { describe, expect, it, vi } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useArray from "./useArray";

/**
 * Renders the hook with `["a", "b", "c"]`.
 *
 * @returns The render result.
 */
const renderArray = () => renderHook(() => useArray(["a", "b", "c"]));

describe("useArray", () => {
  it("accepts an initial array or a lazy initialiser", () => {
    /** Lazy initialiser, which should run once. */
    const init = vi.fn(() => [1, 2]);
    /** The hook rendered with the lazy initialiser. */
    const { result, rerender } = renderHook(() => useArray(init));

    rerender();

    expect(result.current.array).toEqual([1, 2]);
    expect(init).toHaveBeenCalledOnce();
    expect(renderArray().result.current.array).toEqual(["a", "b", "c"]);
  });

  it("push appends an element", () => {
    /** The rendered hook. */
    const { result } = renderArray();

    act(() => result.current.push("d"));

    expect(result.current.array).toEqual(["a", "b", "c", "d"]);
  });

  it("filter keeps matching elements", () => {
    /** The rendered hook. */
    const { result } = renderArray();

    act(() => result.current.filter((value) => value !== "b"));

    expect(result.current.array).toEqual(["a", "c"]);
  });

  it("update replaces the element at an index", () => {
    /** The rendered hook. */
    const { result } = renderArray();

    act(() => result.current.update(1, "x"));

    expect(result.current.array).toEqual(["a", "x", "c"]);
  });

  it("remove deletes the element at an index", () => {
    /** The rendered hook. */
    const { result } = renderArray();

    act(() => result.current.remove(0));

    expect(result.current.array).toEqual(["b", "c"]);
  });

  it("clear empties the array", () => {
    /** The rendered hook. */
    const { result } = renderArray();

    act(() => result.current.clear());

    expect(result.current.array).toEqual([]);
  });

  it("set accepts a value or an updater", () => {
    /** The rendered hook. */
    const { result } = renderArray();

    act(() => result.current.set(["z"]));
    act(() => result.current.set((previous) => [...previous, "y"]));

    expect(result.current.array).toEqual(["z", "y"]);
  });

  it("applies batched updates in order", () => {
    /** The rendered hook. */
    const { result } = renderArray();

    act(() => {
      result.current.push("d");
      result.current.remove(0);
      result.current.update(0, "x");
    });

    expect(result.current.array).toEqual(["x", "c", "d"]);
  });

  it("replaces the array instead of mutating it", () => {
    /** The rendered hook. */
    const { result } = renderArray();
    /** The array before the update. */
    const before = result.current.array;

    act(() => result.current.push("d"));

    expect(result.current.array).not.toBe(before);
    expect(before).toEqual(["a", "b", "c"]);
  });

  it.each([-1, 3, 5])("update ignores the out-of-range index %i", (index) => {
    /** The rendered hook. */
    const { result } = renderArray();

    act(() => result.current.update(index, "x"));

    expect(result.current.array).toEqual(["a", "b", "c"]);
  });

  it.each([-1, 3, 5])("remove ignores the out-of-range index %i", (index) => {
    /** The rendered hook. */
    const { result } = renderArray();

    act(() => result.current.remove(index));

    expect(result.current.array).toEqual(["a", "b", "c"]);
  });

  it("keeps its functions stable across renders", () => {
    /** The rendered hook. */
    const { result } = renderArray();
    /** The functions from the first render. */
    const { set, push, filter, update, remove, clear } = result.current;

    act(() => push("d"));

    expect(result.current).toMatchObject({
      set,
      push,
      filter,
      update,
      remove,
      clear,
    });
  });
});
