import { useContext, useLayoutEffect } from "react";
import { describe, expect, it, vi } from "vitest";

import { render, renderHook } from "../../../tests/utils/render";
import { createSelectorContext } from "./createSelectorContext";

describe("createSelectorContext", () => {
  it("has no store outside the provider", () => {
    /** The context under test. */
    const context = createSelectorContext<number>();
    /** The store context's value outside the provider. */
    const { result } = renderHook(() => useContext(context.storeContext));
    expect(result.current).toBeNull();
  });

  it("keeps one store whose value is the provider's latest", () => {
    /** The context under test. */
    const context = createSelectorContext<number>();
    /** Called with the store and its value on every render. */
    const seen = vi.fn();
    /**
     * Records the store and its value.
     *
     * @returns Nothing visible.
     */
    function Reader() {
      /** The provider's store. */
      const store = useContext(context.storeContext);
      seen(store, store?.get());
      return null;
    }
    /** The rendered tree. */
    const { rerender } = render(
      <context.Provider value={1}>
        <Reader />
      </context.Provider>
    );
    rerender(
      <context.Provider value={2}>
        <Reader />
      </context.Provider>
    );

    expect(seen.mock.calls.map(([, value]) => value)).toEqual([1, 2]);
    expect(seen.mock.calls[0][0]).toBe(seen.mock.calls[1][0]);
  });

  it("notifies subscribers when the value changes, not when it is the same", () => {
    /** The context under test. */
    const context = createSelectorContext<number>();
    /** A subscriber. */
    const listener = vi.fn();
    /**
     * Subscribes the listener to the store.
     *
     * @returns Nothing visible.
     */
    function Subscriber() {
      /** The provider's store. */
      const store = useContext(context.storeContext);
      useLayoutEffect(() => store?.subscribe(listener), [store]);
      return null;
    }
    /** The rendered tree. */
    const { rerender } = render(
      <context.Provider value={1}>
        <Subscriber />
      </context.Provider>
    );
    listener.mockClear();

    rerender(
      <context.Provider value={1}>
        <Subscriber />
      </context.Provider>
    );
    expect(listener).not.toHaveBeenCalled();

    rerender(
      <context.Provider value={2}>
        <Subscriber />
      </context.Provider>
    );
    expect(listener).toHaveBeenCalled();
  });
});
