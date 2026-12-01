import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useDebounce from "./useDebounce";

/**
 * Renders the hook with a dependency that can be changed through `rerender`.
 *
 * @param callback - The debounced callback.
 * @returns The render result.
 */
const renderDebounce = (callback: () => void) =>
  renderHook(({ query }) => useDebounce(callback, 100, [query]), {
    initialProps: { query: "a" },
  });

describe("useDebounce", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("calls the callback once the delay passes after mounting", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    renderDebounce(callback);

    act(() => vi.advanceTimersByTime(99));
    expect(callback).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(1));
    expect(callback).toHaveBeenCalledOnce();
  });

  it("calls the callback once after the dependencies stop changing", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { rerender } = renderDebounce(callback);

    for (const query of ["ab", "abc", "abcd"]) {
      act(() => vi.advanceTimersByTime(60));
      rerender({ query });
    }
    expect(callback).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(100));
    expect(callback).toHaveBeenCalledOnce();
  });

  it("does not restart the timer when re-rendered with the same dependencies", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { rerender } = renderDebounce(callback);

    act(() => vi.advanceTimersByTime(60));
    rerender({ query: "a" });
    act(() => vi.advanceTimersByTime(40));

    expect(callback).toHaveBeenCalledOnce();
  });

  it("cancels a pending call on unmount", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { unmount } = renderDebounce(callback);

    unmount();
    act(() => vi.advanceTimersByTime(1000));

    expect(callback).not.toHaveBeenCalled();
  });
});
