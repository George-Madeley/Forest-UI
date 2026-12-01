import { describe, expect, it, vi } from "vitest";

import { renderHook } from "../../../tests/utils/render";
import useUpdateEffect from "./useUpdateEffect";

/**
 * Renders the hook with a dependency that can be changed through `rerender`.
 *
 * @param callback - The effect.
 * @returns The render result.
 */
const renderUpdateEffect = (callback: () => void | (() => void)) =>
  renderHook(({ dep }) => useUpdateEffect(callback, [dep]), {
    initialProps: { dep: 1 },
  });

describe("useUpdateEffect", () => {
  it("skips the first render", () => {
    /** Effect that records its calls. */
    const callback = vi.fn();
    renderUpdateEffect(callback);

    expect(callback).not.toHaveBeenCalled();
  });

  it("runs when a dependency changes", () => {
    /** Effect that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { rerender } = renderUpdateEffect(callback);

    rerender({ dep: 2 });
    expect(callback).toHaveBeenCalledOnce();

    rerender({ dep: 3 });
    expect(callback).toHaveBeenCalledTimes(2);
  });

  it("does not run when re-rendered with the same dependencies", () => {
    /** Effect that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { rerender } = renderUpdateEffect(callback);

    rerender({ dep: 1 });

    expect(callback).not.toHaveBeenCalled();
  });

  it("runs the effect's cleanup before the next run and on unmount", () => {
    /** Cleanup returned by the effect. */
    const cleanup = vi.fn();
    /** The rendered hook. */
    const { rerender, unmount } = renderUpdateEffect(() => cleanup);

    rerender({ dep: 2 });
    expect(cleanup).not.toHaveBeenCalled();

    rerender({ dep: 3 });
    expect(cleanup).toHaveBeenCalledOnce();

    unmount();
    expect(cleanup).toHaveBeenCalledTimes(2);
  });

  it("runs on every re-render without dependencies, except the first", () => {
    /** Effect that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { rerender } = renderHook(() => useUpdateEffect(callback));

    rerender();
    rerender();

    expect(callback).toHaveBeenCalledTimes(2);
  });
});
