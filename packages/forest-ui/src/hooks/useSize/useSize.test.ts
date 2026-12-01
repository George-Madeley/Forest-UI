import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useSize from "./useSize";

/** Callback of the most recently created observer. */
let notify: ResizeObserverCallback | undefined;
/** Records `observe` calls. */
const observe = vi.fn();
/** Records `disconnect` calls. */
const disconnect = vi.fn();

/** ResizeObserver whose callback the tests trigger by hand. */
class RecordingResizeObserver {
  /**
   * Stores the callback for {@link notify}.
   *
   * @param callback - The observer callback.
   */
  constructor(callback: ResizeObserverCallback) {
    notify = callback;
  }
  observe = observe;
  unobserve = vi.fn();
  disconnect = disconnect;
}

/**
 * Reports a new content size to the observer.
 *
 * @param width - The new width.
 * @param height - The new height.
 */
const resize = (width: number, height: number) =>
  act(() =>
    notify?.(
      [
        { contentRect: new DOMRectReadOnly(0, 0, width, height) },
      ] as ResizeObserverEntry[],
      {} as ResizeObserver
    )
  );

describe("useSize", () => {
  beforeEach(() => {
    notify = undefined;
    vi.stubGlobal("ResizeObserver", RecordingResizeObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("is undefined until the first resize is observed", () => {
    /** The rendered hook. */
    const { result } = renderHook(() =>
      useSize({ current: document.createElement("div") })
    );

    expect(result.current).toBeUndefined();
  });

  it("observes the element and returns its latest content rect", () => {
    /** The observed element. */
    const element = document.createElement("div");
    /** The rendered hook. */
    const { result } = renderHook(() => useSize({ current: element }));

    expect(observe).toHaveBeenCalledWith(element);

    resize(120, 40);
    expect(result.current).toMatchObject({ width: 120, height: 40 });

    resize(200, 50);
    expect(result.current).toMatchObject({ width: 200, height: 50 });
  });

  it("does nothing while the ref is empty", () => {
    /** The rendered hook. */
    const { result } = renderHook(() => useSize({ current: null }));

    expect(notify).toBeUndefined();
    expect(result.current).toBeUndefined();
  });

  it("disconnects the observer on unmount", () => {
    /** The rendered hook. */
    const { unmount } = renderHook(() =>
      useSize({ current: document.createElement("div") })
    );

    unmount();

    expect(disconnect).toHaveBeenCalled();
  });
});
