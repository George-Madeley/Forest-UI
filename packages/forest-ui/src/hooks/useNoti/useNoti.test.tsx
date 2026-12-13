import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import notiContext, { Noti, NotiContext } from "../../contexts/notiContext";
import useNoti from "./useNoti";

/**
 * Renders the hook with a stub context.
 *
 * @returns The rendered hook and the stub context.
 */
const renderUseNoti = () => {
  /** The committed notifications. */
  let committed: Noti[] = [];
  /** The stub context. */
  const context: NotiContext = {
    closeNoti: vi.fn(),
    committed,
    drawerOpen: false,
    enqueueNoti: vi.fn(),
    setCommitted: vi.fn((value) => {
      committed = typeof value === "function" ? value(committed) : value;
    }),
    staged: [],
    toggleDrawerOpen: vi.fn(),
  };
  /**
   * Provides the stub context.
   *
   * @param props - The children.
   * @returns The children inside the context.
   */
  const wrapper = (props: PropsWithChildren) => (
    <notiContext.Provider value={context}>
      {props.children}
    </notiContext.Provider>
  );
  return {
    context,
    /**
     * The notifications committed so far.
     *
     * @returns The notifications.
     */
    committed: () => committed,
    result: renderHook(() => useNoti(), { wrapper }).result,
  };
};

describe("useNoti", () => {
  it("throws outside a NotiProvider", () => {
    expect(() => renderHook(() => useNoti())).toThrow(/NotiProvider/);
  });

  it("enqueues an info notification and returns its key", () => {
    /** The rendered hook and stub context. */
    const { context, result } = renderUseNoti();
    /** The new notification's key. */
    let key: Noti["key"] | undefined;

    act(() => {
      key = result.current.addNoti("Saved");
    });

    expect(context.enqueueNoti).toHaveBeenCalledWith(
      expect.objectContaining({ key, message: "Saved", variant: "info" })
    );
    expect(context.setCommitted).not.toHaveBeenCalled();
  });

  it("uses and returns a given key", () => {
    /** The rendered hook. */
    const { result } = renderUseNoti();

    expect(result.current.addNoti("Saved", { key: "mine" })).toBe("mine");
  });

  it("commits a notification with commit", () => {
    /** The rendered hook and stub context. */
    const { committed, result } = renderUseNoti();

    act(() => {
      result.current.addNoti("Kept", { commit: true });
    });

    expect(committed().map(({ message }) => message)).toEqual(["Kept"]);
  });

  it("closes through the provider", () => {
    /** The rendered hook and stub context. */
    const { context, result } = renderUseNoti();

    result.current.closeNoti(3);

    expect(context.closeNoti).toHaveBeenCalledWith(3);
  });

  it("removes a committed notification by key, including 0", () => {
    /** The rendered hook and stub context. */
    const { committed, context, result } = renderUseNoti();
    context.setCommitted([
      { date: 0, key: 0, message: "Zero" },
      { date: 0, key: 1, message: "One" },
    ]);

    act(() => result.current.removeNoti(0));

    expect(committed().map(({ message }) => message)).toEqual(["One"]);
  });
});
