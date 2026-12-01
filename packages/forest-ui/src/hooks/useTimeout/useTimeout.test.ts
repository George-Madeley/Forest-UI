import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useTimeout from "./useTimeout";

describe("useTimeout", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("does not start until reset is called", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    renderHook(() => useTimeout(callback, 100));

    act(() => vi.advanceTimersByTime(1000));

    expect(callback).not.toHaveBeenCalled();
  });

  it("calls the callback once after the delay", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { result } = renderHook(() => useTimeout(callback, 100));

    act(() => result.current.reset());
    act(() => vi.advanceTimersByTime(99));
    expect(callback).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(1));
    expect(callback).toHaveBeenCalledOnce();

    act(() => vi.advanceTimersByTime(1000));
    expect(callback).toHaveBeenCalledOnce();
  });

  it("restarts the delay when reset again", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { result } = renderHook(() => useTimeout(callback, 100));

    act(() => result.current.reset());
    act(() => vi.advanceTimersByTime(60));
    act(() => result.current.reset());
    act(() => vi.advanceTimersByTime(60));
    expect(callback).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(40));
    expect(callback).toHaveBeenCalledOnce();
  });

  it("clear cancels a pending call", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { result } = renderHook(() => useTimeout(callback, 100));

    act(() => result.current.reset());
    act(() => result.current.clear());
    act(() => vi.advanceTimersByTime(1000));

    expect(callback).not.toHaveBeenCalled();
  });

  it("cancels a pending call on unmount", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { result, unmount } = renderHook(() => useTimeout(callback, 100));

    act(() => result.current.reset());
    unmount();
    act(() => vi.advanceTimersByTime(1000));

    expect(callback).not.toHaveBeenCalled();
  });

  it("calls the latest callback without restarting the timer", () => {
    /** Callback passed on the first render. */
    const first = vi.fn();
    /** Callback passed after the timer started. */
    const second = vi.fn();
    /** The rendered hook. */
    const { result, rerender } = renderHook(
      ({ callback }) => useTimeout(callback, 100),
      { initialProps: { callback: first } }
    );

    act(() => result.current.reset());
    act(() => vi.advanceTimersByTime(50));
    rerender({ callback: second });
    act(() => vi.advanceTimersByTime(50));

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledOnce();
  });

  it("uses the new delay on the next reset", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { result, rerender } = renderHook(
      ({ delay }) => useTimeout(callback, delay),
      { initialProps: { delay: 100 } }
    );

    rerender({ delay: 300 });
    act(() => result.current.reset());
    act(() => vi.advanceTimersByTime(299));
    expect(callback).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(1));
    expect(callback).toHaveBeenCalledOnce();
  });

  it("keeps clear stable, and reset stable while the delay is unchanged", () => {
    /** The rendered hook. */
    const { result, rerender } = renderHook(
      ({ delay }) => useTimeout(() => {}, delay),
      { initialProps: { delay: 100 } }
    );
    /** The functions from the first render. */
    const { reset, clear } = result.current;

    rerender({ delay: 100 });
    expect(result.current.reset).toBe(reset);

    rerender({ delay: 200 });
    expect(result.current.reset).not.toBe(reset);
    expect(result.current.clear).toBe(clear);
  });
});
