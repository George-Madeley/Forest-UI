import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useWindowSize from "./useWindowSize";

/** The jsdom window size before each test. */
const initial = { width: window.innerWidth, height: window.innerHeight };

/**
 * Sets the window size and dispatches a resize event.
 *
 * @param width - The new inner width.
 * @param height - The new inner height.
 */
const resizeWindow = (width: number, height: number) =>
  act(() => {
    Object.assign(window, { innerWidth: width, innerHeight: height });
    window.dispatchEvent(new Event("resize"));
  });

describe("useWindowSize", () => {
  afterEach(() => {
    Object.assign(window, {
      innerWidth: initial.width,
      innerHeight: initial.height,
    });
  });

  it("returns the current window size", () => {
    /** The rendered hook. */
    const { result } = renderHook(() => useWindowSize());

    expect(result.current).toEqual(initial);
  });

  it("updates when the window is resized", () => {
    /** The rendered hook. */
    const { result } = renderHook(() => useWindowSize());

    resizeWindow(800, 600);

    expect(result.current).toEqual({ width: 800, height: 600 });
  });

  it("keeps the same object while the size is unchanged", () => {
    /** The rendered hook. */
    const { result, rerender } = renderHook(() => useWindowSize());
    /** The size object from the first render. */
    const first = result.current;

    rerender();
    resizeWindow(initial.width, initial.height);

    expect(result.current).toBe(first);
  });

  it("returns 0 × 0 during server rendering", () => {
    /**
     * Renders the window size as text.
     *
     * @returns The size, e.g. `0x0`.
     */
    function Size() {
      /** The window size. */
      const { width, height } = useWindowSize();
      return `${width}x${height}`;
    }

    expect(renderToString(<Size />)).toBe("0x0");
  });
});
