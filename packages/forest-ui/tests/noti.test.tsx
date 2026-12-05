import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import useNoti from "../src/hooks/useNoti";
import NotiProvider from "../src/providers/NotiProvider";
import {
  act,
  fireEvent,
  renderHook,
  screen,
  userEvent,
  waitFor,
} from "./utils/render";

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
      result.current.addErrorNoti(undefined);
    });

    expect(await screen.findByText("Network Error")).toBeInTheDocument();
    expect(
      await screen.findByText("[Code: -1] - Unknown error")
    ).toBeInTheDocument();
  });

  it("addErrorNoti shows thrown strings and numbers as the message", async () => {
    /** The rendered hook. */
    const { result } = renderNoti();

    act(() => {
      result.current.addErrorNoti("Session expired");
      result.current.addErrorNoti(404);
    });

    expect(await screen.findByText("Session expired")).toBeInTheDocument();
    expect(await screen.findByText("404")).toBeInTheDocument();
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

  it("calls onLeave once the notification has left, not when shown", async () => {
    /** The rendered hook. */
    const { result } = renderNoti();
    /** Callback for when the notification leaves. */
    const onLeave = vi.fn();
    /** The caller's own exit callback, which must still run. */
    const onExited = vi.fn();
    act(() => {
      result.current.addNoti("Leaving", { onLeave, onExited });
    });

    expect(
      await screen.findByRole("button", { name: "Dismiss notification" })
    ).toBeInTheDocument();
    expect(onLeave).not.toHaveBeenCalled();

    await userEvent.click(
      await screen.findByRole("button", { name: "Dismiss notification" })
    );

    await waitFor(() => expect(onLeave).toHaveBeenCalledOnce());
    expect(onExited).toHaveBeenCalledOnce();
  });

  it("passes notistack props through", async () => {
    /** The rendered hook. */
    const { result } = renderNoti({ maxSnack: 1 });

    act(() => {
      result.current.addNoti("First");
      result.current.addNoti("Second");
    });

    expect(await screen.findByText("First")).toBeInTheDocument();
    expect(screen.queryByText("Second")).toBeNull();
  });

  it("renders no drawer with disableNotiDrawer", async () => {
    /** The rendered hook. */
    const { result } = renderNoti({ disableNotiDrawer: true });
    act(() => {
      result.current.addNoti("Committed", { commit: true });
    });

    act(() => result.current.toggleDrawerOpen(true));

    await screen.findByText("Committed");
    expect(
      screen.queryByRole("button", { name: "Close notifications" })
    ).toBeNull();
  });
});

describe("NotiProvider scrollOffset", () => {
  /**
   * Fakes the page's scroll position and size.
   *
   * @param scroll - The scroll position and document size, in px.
   * @param scroll.x - The horizontal scroll position.
   * @param scroll.y - The vertical scroll position.
   * @param scroll.width - The document's scroll width.
   * @param scroll.height - The document's scroll height.
   */
  const setScroll = (scroll: {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
  }) => {
    vi.spyOn(window, "scrollX", "get").mockReturnValue(scroll.x ?? 0);
    vi.spyOn(window, "scrollY", "get").mockReturnValue(scroll.y ?? 0);
    vi.spyOn(document.documentElement, "scrollWidth", "get").mockReturnValue(
      scroll.width ?? 0
    );
    vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(
      scroll.height ?? 0
    );
  };

  /**
   * Shows a notification, and returns notistack's staging container.
   *
   * @param props - The provider props.
   * @returns The container.
   */
  const showNoti = async (props: Parameters<typeof NotiProvider>[0]) => {
    /** The rendered hook. */
    const { result } = renderNoti(props);
    act(() => {
      result.current.addNoti("Positioned");
    });
    await screen.findByText("Positioned");
    return document.querySelector<HTMLElement>(".notistack-SnackbarContainer");
  };

  /**
   * Scrolls the window, firing the scroll event.
   *
   * @param scroll - The new scroll position and document size.
   */
  const scrollTo = (scroll: Parameters<typeof setScroll>[0]) => {
    setScroll(scroll);
    fireEvent.scroll(window);
  };

  it("moves the staging area down by the top offset, less the scroll", async () => {
    setScroll({});
    /** The staging container. */
    const container = await showNoti({ scrollOffset: { top: 64 } });

    await waitFor(() =>
      expect(container).toHaveStyle({ transform: "translate(0px, 64px)" })
    );

    scrollTo({ y: 40 });
    expect(container).toHaveStyle({ transform: "translate(0px, 24px)" });

    scrollTo({ y: 200 });
    expect(container).toHaveStyle({ transform: "translate(0px, 0px)" });
  });

  it("moves the staging area up near the end of the page by the bottom offset", async () => {
    // The page can scroll 2000 − 768 (jsdom's innerHeight) = 1232 px.
    setScroll({ height: 2000 });
    /** The staging container. */
    const container = await showNoti({ scrollOffset: { bottom: 100 } });

    scrollTo({ height: 2000, y: 1200 });

    expect(container).toHaveStyle({ transform: "translate(0px, -68px)" });
  });

  it("moves the staging area right by the left offset, less the scroll", async () => {
    setScroll({ width: 2000 });
    /** The staging container. */
    const container = await showNoti({ scrollOffset: { left: 50 } });

    scrollTo({ width: 2000, x: 20 });

    expect(container).toHaveStyle({ transform: "translate(30px, 0px)" });
  });

  it("moves the staging area left near the right edge by the right offset", async () => {
    // The page can scroll 2000 − 1024 (jsdom's innerWidth) = 976 px.
    setScroll({ width: 2000 });
    /** The staging container. */
    const container = await showNoti({ scrollOffset: { right: 40 } });

    scrollTo({ width: 2000, x: 950 });

    expect(container).toHaveStyle({ transform: "translate(-14px, 0px)" });
  });

  it("leaves the staging area alone without an offset", async () => {
    setScroll({});
    /** The staging container. */
    const container = await showNoti({});

    scrollTo({ y: 40 });

    expect(container?.style.transform).toBe("");
  });
});
