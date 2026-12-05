import { StrictMode } from "react";
import { describe, expect, expectTypeOf, it } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useStateWithHistory from "./useStateWithHistory";

/**
 * Renders the hook starting at `0`.
 *
 * @param capacity - The history capacity.
 * @returns The render result.
 */
const renderHistory = (capacity?: number) =>
  renderHook(() => useStateWithHistory<number>(0, capacity));

describe("useStateWithHistory", () => {
  it("starts with the default value as the only history entry", () => {
    /** The rendered hook. */
    const { result } = renderHistory();
    /** The value, history and pointer after the first render. */
    const [value, , { history, pointer }] = result.current;

    expect(value).toBe(0);
    expect(history).toEqual([0]);
    expect(pointer).toBe(0);
  });

  it("records each new value and moves the pointer to it", () => {
    /** The rendered hook. */
    const { result } = renderHistory();

    act(() => result.current[1](1));
    act(() => result.current[1]((previous) => previous + 1));

    expect(result.current[0]).toBe(2);
    expect(result.current[2].history).toEqual([0, 1, 2]);
    expect(result.current[2].pointer).toBe(2);
  });

  it("records one entry per object update under StrictMode", () => {
    /** The hook rendered with an object value inside StrictMode. */
    const { result } = renderHook(
      () => useStateWithHistory<{ n: number }>({ n: 0 }),
      { wrapper: StrictMode }
    );

    act(() => result.current[1]((previous) => ({ n: previous.n + 1 })));

    expect(result.current[0]).toEqual({ n: 1 });
    expect(result.current[2].history).toEqual([{ n: 0 }, { n: 1 }]);

    act(() => result.current[2].back());

    expect(result.current[0]).toEqual({ n: 0 });
  });

  it("does not record a value equal to the current one", () => {
    /** The rendered hook. */
    const { result } = renderHistory();

    act(() => result.current[1](0));

    expect(result.current[2].history).toEqual([0]);
  });

  it("back and forward move through the history and stop at its ends", () => {
    /** The rendered hook. */
    const { result } = renderHistory();
    act(() => result.current[1](1));
    act(() => result.current[1](2));

    act(() => result.current[2].back());
    act(() => result.current[2].back());
    act(() => result.current[2].back());
    expect(result.current[0]).toBe(0);
    expect(result.current[2].pointer).toBe(0);

    act(() => result.current[2].forward());
    expect(result.current[0]).toBe(1);

    act(() => result.current[2].forward());
    act(() => result.current[2].forward());
    expect(result.current[0]).toBe(2);
    expect(result.current[2].pointer).toBe(2);
  });

  it("go jumps to an index and ignores indexes out of range", () => {
    /** The rendered hook. */
    const { result } = renderHistory();
    act(() => result.current[1](1));
    act(() => result.current[1](2));

    act(() => result.current[2].go(0));
    expect(result.current[0]).toBe(0);

    act(() => result.current[2].go(5));
    act(() => result.current[2].go(-1));
    expect(result.current[0]).toBe(0);
    expect(result.current[2].pointer).toBe(0);
  });

  it("drops the forward history when setting after going back", () => {
    /** The rendered hook. */
    const { result } = renderHistory();
    act(() => result.current[1](1));
    act(() => result.current[1](2));
    act(() => result.current[2].back());

    act(() => result.current[1](9));

    expect(result.current[2].history).toEqual([0, 1, 9]);
    expect(result.current[2].pointer).toBe(2);
  });

  it("drops the oldest entries beyond the capacity", () => {
    /** The hook rendered with a capacity of 3. */
    const { result } = renderHistory(3);

    for (const value of [1, 2, 3, 4]) act(() => result.current[1](value));

    expect(result.current[2].history).toEqual([2, 3, 4]);
    expect(result.current[2].pointer).toBe(2);
  });

  it("keeps the last 10 entries by default", () => {
    /** The rendered hook. */
    const { result } = renderHistory();

    for (const value of Array.from({ length: 12 }, (_, i) => i + 1))
      act(() => result.current[1](value));

    expect(result.current[2].history).toHaveLength(10);
    expect(result.current[2].history[0]).toBe(3);
  });

  it("keeps its functions stable across renders", () => {
    /** The rendered hook. */
    const { result } = renderHistory();
    /** The setter from the first render. */
    const set = result.current[1];
    /** The navigation functions from the first render. */
    const { back, forward, go } = result.current[2];

    act(() => set(1));

    expect(result.current[1]).toBe(set);
    expect(result.current[2]).toMatchObject({ back, forward, go });
  });

  it("infers widened types from the default value", () => {
    /** The hook rendered with a number and a boolean default. */
    const { result } = renderHook(() => ({
      count: useStateWithHistory(0),
      flag: useStateWithHistory(false),
    }));

    expectTypeOf(result.current.count[0]).toEqualTypeOf<number>();
    expectTypeOf(result.current.flag[0]).toEqualTypeOf<boolean>();

    act(() => {
      result.current.count[1](1);
      result.current.flag[1](true);
    });

    expect(result.current.count[0]).toBe(1);
    expect(result.current.flag[0]).toBe(true);
  });
});
