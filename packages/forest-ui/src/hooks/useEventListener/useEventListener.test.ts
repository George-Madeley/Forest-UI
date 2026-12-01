import { describe, expect, it, vi } from "vitest";

import { renderHook } from "../../../tests/utils/render";
import useEventListener from "./useEventListener";

/**
 * Dispatches a plain event of the given type on `window`.
 *
 * @param type - The event type.
 */
const fire = (type: string) => window.dispatchEvent(new Event(type));

describe("useEventListener", () => {
  it("calls the callback with each window event of the given type", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    renderHook(() => useEventListener("resize", callback));

    fire("resize");
    fire("resize");
    fire("scroll");

    expect(callback).toHaveBeenCalledTimes(2);
    expect(callback.mock.calls[0][0]).toBeInstanceOf(Event);
  });

  it("calls the latest callback without re-attaching the listener", () => {
    /** Spy on listener registration. */
    const add = vi.spyOn(window, "addEventListener");
    /** Callback passed on the first render. */
    const first = vi.fn();
    /** Callback passed on the second render. */
    const second = vi.fn();
    /** The rendered hook. */
    const { rerender } = renderHook(
      ({ callback }) => useEventListener("resize", callback),
      { initialProps: { callback: first } }
    );

    rerender({ callback: second });
    fire("resize");

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledOnce();
    expect(add.mock.calls.filter(([type]) => type === "resize")).toHaveLength(
      1
    );
  });

  it("listens to the new event type when it changes", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { rerender } = renderHook(
      ({ type }: { type: "resize" | "scroll" }) =>
        useEventListener(type, callback),
      { initialProps: { type: "resize" } }
    );

    rerender({ type: "scroll" });
    fire("resize");
    fire("scroll");

    expect(callback).toHaveBeenCalledOnce();
    expect(callback.mock.calls[0][0].type).toBe("scroll");
  });

  it("removes the listener on unmount", () => {
    /** Callback that records its calls. */
    const callback = vi.fn();
    /** The rendered hook. */
    const { unmount } = renderHook(() => useEventListener("resize", callback));

    unmount();
    fire("resize");

    expect(callback).not.toHaveBeenCalled();
  });

  it("passes the options to addEventListener and removeEventListener", () => {
    /** Spy on listener registration. */
    const add = vi.spyOn(window, "addEventListener");
    /** Spy on listener removal. */
    const remove = vi.spyOn(window, "removeEventListener");
    /** The rendered hook. */
    const { unmount } = renderHook(() =>
      useEventListener("keydown", () => {}, true)
    );

    unmount();

    expect(add).toHaveBeenCalledWith("keydown", expect.any(Function), true);
    expect(remove).toHaveBeenCalledWith(
      "keydown",
      add.mock.calls.find(([type]) => type === "keydown")?.[1],
      true
    );
  });
});
