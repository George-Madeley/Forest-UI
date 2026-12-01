import { describe, expect, it, vi } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useOnMount from "./useOnMount";

/**
 * Renders the hook with a dependency that can be changed through `rerender`.
 *
 * @param callback - The effect.
 * @returns The render result.
 */
const renderOnMount = (callback: () => void) =>
  renderHook(({ dep }) => useOnMount(callback, [dep]), {
    initialProps: { dep: 1 },
  });

describe("useOnMount", () => {
  it("runs on mount", () => {
    /** Effect that records its calls. */
    const callback = vi.fn();
    renderOnMount(callback);

    expect(callback).toHaveBeenCalledOnce();
  });

  it("does not run again when a dependency changes", () => {
    /** Effect that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { rerender } = renderOnMount(callback);

    rerender({ dep: 2 });
    rerender({ dep: 3 });

    expect(callback).toHaveBeenCalledOnce();
  });

  it("runs once more at the next dependency change after reset", () => {
    /** Effect that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { result, rerender } = renderOnMount(callback);

    act(() => {
      result.current();
    });
    rerender({ dep: 1 });
    expect(callback).toHaveBeenCalledOnce();

    rerender({ dep: 2 });
    expect(callback).toHaveBeenCalledTimes(2);

    rerender({ dep: 3 });
    expect(callback).toHaveBeenCalledTimes(2);
  });

  it("runs the effect's cleanup on unmount", () => {
    /** Cleanup returned by the effect. */
    const cleanup = vi.fn();
    /** The rendered hook. */
    const { unmount } = renderHook(() => useOnMount(() => cleanup, []));

    unmount();

    expect(cleanup).toHaveBeenCalledOnce();
  });

  it("keeps reset stable across renders", () => {
    /** The rendered hook. */
    const { result, rerender } = renderOnMount(() => {});
    /** The reset function from the first render. */
    const reset = result.current;

    rerender({ dep: 2 });

    expect(result.current).toBe(reset);
  });
});
