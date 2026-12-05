import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import blockerContext, { BlockerItem } from "../../contexts/blockerContext";
import useBlocker from "./useBlocker";

/** Records registrations. */
const add = vi.fn();
/** Records removals. */
const remove = vi.fn();
/** Stable context value, as BlockerProvider memoises its own. */
const value = { add, remove };

/**
 * Provides a blocker context that records its calls.
 *
 * @param props - The children.
 * @returns The children inside the provider.
 */
const wrapper = (props: PropsWithChildren) => (
  <blockerContext.Provider value={value}>
    {props.children}
  </blockerContext.Provider>
);

/** Blocks every navigation. */
const condition: BlockerItem["condition"] = () => true;
/** Lets the navigation proceed. */
const onBlock: BlockerItem["onBlock"] = async () => "proceed";

describe("useBlocker", () => {
  it("throws outside the BlockerProvider", () => {
    expect(() =>
      renderHook(() => useBlocker("form", condition, onBlock))
    ).toThrow(/BlockerProvider/);
  });

  it("registers the blocker under its tag on mount and removes it on unmount", () => {
    /** The rendered hook. */
    const { unmount } = renderHook(
      () => useBlocker("form", condition, onBlock),
      { wrapper }
    );

    expect(add).toHaveBeenCalledWith("form", { condition, onBlock });

    unmount();
    expect(remove).toHaveBeenCalledWith("form");
  });

  it("moves the blocker when the tag changes", () => {
    /** The rendered hook. */
    const { rerender } = renderHook(
      ({ tag }) => useBlocker(tag, condition, onBlock),
      { wrapper, initialProps: { tag: "a" } }
    );

    rerender({ tag: "b" });

    expect(remove).toHaveBeenCalledWith("a");
    expect(add).toHaveBeenLastCalledWith("b", { condition, onBlock });
  });

  it("does not re-register while its arguments are unchanged", () => {
    /** The rendered hook. */
    const { rerender } = renderHook(
      () => useBlocker("form", condition, onBlock),
      { wrapper }
    );

    rerender();

    expect(add).toHaveBeenCalledOnce();
  });

  it("returns a function that removes the blocker", () => {
    /** The rendered hook. */
    const { result } = renderHook(
      () => useBlocker("form", condition, onBlock),
      { wrapper }
    );

    act(() => result.current());

    expect(remove).toHaveBeenCalledWith("form");
  });

  it("uses the latest handlers without re-registering", async () => {
    add.mockClear();
    /** Handler passed on the second render. */
    const later = vi.fn<BlockerItem["onBlock"]>(async () => "reset");
    /** The rendered hook. */
    const { rerender } = renderHook(
      ({ handler }) => useBlocker("form", () => false, handler),
      { wrapper, initialProps: { handler: onBlock } }
    );

    rerender({ handler: later });

    expect(add).toHaveBeenCalledOnce();
    /** The item the hook registered. */
    const item: BlockerItem = add.mock.calls[0][1];
    await item.onBlock({
      pathname: "/",
      search: "",
      hash: "",
      state: null,
      key: "k",
    });
    expect(later).toHaveBeenCalledOnce();
  });
});
