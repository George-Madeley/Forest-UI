import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import useNoti from "../src/hooks/useNoti";
import NotiProvider from "../src/providers/NotiProvider";
import { act, renderHook, screen, userEvent, waitFor } from "./utils/render";

/**
 * Renders the hook inside a NotiProvider.
 *
 * @param props - Extra provider props.
 * @returns The render result.
 */
const renderNoti = (props: Parameters<typeof NotiProvider>[0] = {}) => {
  /**
   * Provides the notifications.
   *
   * @param wrapperProps - The children.
   * @returns The children inside the provider.
   */
  const wrapper = (wrapperProps: PropsWithChildren) => (
    <NotiProvider {...props}>{wrapperProps.children}</NotiProvider>
  );
  return renderHook(() => useNoti(), { wrapper });
};

describe("useNoti with NotiProvider", () => {
  it("throws outside a NotiProvider", () => {
    expect(() => renderHook(() => useNoti())).toThrow(/NotiProvider/);
  });

  it("shows a notification and returns its key", async () => {
    /** The rendered hook. */
    const { result } = renderNoti();
    /** The new notification's key. */
    let key: number | undefined;

    act(() => {
      key = Number(result.current.addNoti("Device saved"));
    });

    expect(await screen.findByText("Device saved")).toBeInTheDocument();
    expect(key).toEqual(expect.any(Number));
  });

  it("prefixes the code to the message", async () => {
    /** The rendered hook. */
    const { result } = renderNoti();

    act(() => {
      result.current.addNoti("Timed out", { code: 504 });
    });

    expect(
      await screen.findByText("[Code: 504] - Timed out")
    ).toBeInTheDocument();
  });

  it("shows markup as text unless html is set", async () => {
    /** The rendered hook. */
    const { result } = renderNoti();

    act(() => {
      result.current.addNoti("<b>plain</b>");
      result.current.addNoti("<b>bold</b>", { html: true });
    });

    expect(await screen.findByText("<b>plain</b>")).toBeInTheDocument();
    expect((await screen.findByText("bold")).tagName).toBe("B");
  });

  it("keeps committed notifications until they are removed", () => {
    /** The rendered hook. */
    const { result } = renderNoti();
    /** Keys of the committed notifications. */
    const keys: unknown[] = [];

    act(() => {
      keys.push(result.current.addNoti("First", { commit: true }));
      keys.push(result.current.addNoti("Second", { commit: true }));
      result.current.addNoti("Not committed");
    });
    expect(result.current.committedNoti.map(({ message }) => message)).toEqual([
      "First",
      "Second",
    ]);

    act(() => result.current.removeNoti(keys[0] as number));
    expect(result.current.committedNoti.map(({ message }) => message)).toEqual([
      "Second",
    ]);

    act(() => result.current.removeNoti());
    expect(result.current.committedNoti).toEqual([]);
  });

  it("commits nothing with disableCommitArea", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ disableCommitArea: true });

    act(() => {
      result.current.addNoti("Committed?", { commit: true });
    });

    expect(result.current.committedNoti).toEqual([]);
  });

  it("addErrorNoti shows and commits an error's code and message", async () => {
    /** The rendered hook. */
    const { result } = renderNoti();

    act(() => {
      result.current.addErrorNoti({ code: "E42", message: "Not allowed" });
    });

    expect(
      await screen.findByText("[Code: E42] - Not allowed")
    ).toBeInTheDocument();
    expect(result.current.committedNoti[0]).toMatchObject({
      variant: "error",
      code: "E42",
      message: "Not allowed",
    });
  });

  it("addErrorNoti falls back to generic messages", async () => {
    /** The rendered hook. */
    const { result } = renderNoti();

    act(() => {
      result.current.addErrorNoti({});
      result.current.addErrorNoti("not an object");
    });

    expect(await screen.findByText("Network Error")).toBeInTheDocument();
    expect(
      await screen.findByText("[Code: -1] - Unknown error")
    ).toBeInTheDocument();
  });

  it("closeNoti dismisses a notification", async () => {
    /** The rendered hook. */
    const { result } = renderNoti();
    /** The notification's key. */
    let key: number | undefined;
    act(() => {
      key = Number(result.current.addNoti("Closing soon"));
    });
    await screen.findByText("Closing soon");

    act(() => result.current.closeNoti(key));

    await waitFor(() => expect(screen.queryByText("Closing soon")).toBeNull());
  });

  it("the dismiss button closes a notification", async () => {
    /** The rendered hook. */
    const { result } = renderNoti();
    act(() => {
      result.current.addNoti("Dismiss me");
    });

    await userEvent.click(
      await screen.findByRole("button", { name: "Dismiss notification" })
    );

    await waitFor(() => expect(screen.queryByText("Dismiss me")).toBeNull());
  });

  it("toggleDrawerOpen opens the drawer of committed notifications", async () => {
    /** The rendered hook. */
    const { result } = renderNoti();
    act(() => {
      result.current.addNoti("In the drawer", { commit: true });
    });

    act(() => result.current.toggleDrawerOpen(true));

    expect(result.current.drawerOpen).toBe(true);
    expect(
      await screen.findByRole("button", { name: "Close notifications" })
    ).toBeInTheDocument();
  });

  it("calls onLeave by the time the notification has been dismissed", async () => {
    /** The rendered hook. */
    const { result } = renderNoti();
    /** Callback for when the notification leaves. */
    const onLeave = vi.fn();
    act(() => {
      result.current.addNoti("Leaving", { onLeave });
    });

    await userEvent.click(
      await screen.findByRole("button", { name: "Dismiss notification" })
    );

    await waitFor(() => expect(onLeave).toHaveBeenCalledOnce());
  });
});
