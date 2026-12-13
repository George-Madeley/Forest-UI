import { PropsWithChildren } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import useNoti from "../src/hooks/useNoti";
import NotiProvider, {
  notiProviderClasses,
} from "../src/providers/NotiProvider";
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
    act(() => {
      result.current.addNoti("Leaving", { onLeave });
    });

    expect(
      await screen.findByRole("button", { name: "Dismiss notification" })
    ).toBeInTheDocument();
    expect(onLeave).not.toHaveBeenCalled();

    await userEvent.click(
      await screen.findByRole("button", { name: "Dismiss notification" })
    );

    await waitFor(() => expect(onLeave).toHaveBeenCalledOnce());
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
   * Shows a notification, and returns the staging container.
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
    return document.querySelector<HTMLElement>(
      `.${notiProviderClasses.container}`
    );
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

describe("NotiProvider staging area", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  /** Longer than any enter or exit transition of the default theme. */
  const transition = 300;

  /**
   * Advances the fake clock inside `act`.
   *
   * @param ms - Milliseconds to advance.
   */
  const advance = (ms: number) => {
    act(() => {
      vi.advanceTimersByTime(ms);
    });
  };

  /**
   * Adds notifications with the hook, inside `act`.
   *
   * @param add - Adds them.
   */
  const add = (add: () => void) => {
    act(add);
  };

  /**
   * The messages on screen, in the order they were added.
   *
   * @returns The messages.
   */
  const shown = () =>
    Array.from(
      document.querySelectorAll(`.${notiProviderClasses.snack}`),
      (snack) => snack.textContent
    );

  it("queues notifications beyond maxSnack, closing the oldest to make room", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ maxSnack: 2 });

    add(() => {
      result.current.addNoti("First");
      result.current.addNoti("Second");
      result.current.addNoti("Third");
    });
    expect(shown()).toEqual(["First", "Second"]);

    advance(transition);
    expect(shown()).toEqual(["Second", "Third"]);
  });

  it("works through the queue one notification at a time", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ maxSnack: 1 });

    add(() => {
      result.current.addNoti("First");
      result.current.addNoti("Second");
      result.current.addNoti("Third");
    });
    expect(shown()).toEqual(["First"]);

    advance(transition);
    expect(shown()).toEqual(["Second"]);

    advance(transition);
    advance(transition);
    expect(shown()).toEqual(["Third"]);
  });

  it("closes the oldest notification that isn't persist to make room", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ maxSnack: 2 });

    add(() => {
      result.current.addNoti("Pinned", { persist: true });
      result.current.addNoti("Second");
      result.current.addNoti("Third");
    });
    advance(transition);

    expect(shown()).toEqual(["Pinned", "Third"]);
  });

  it("closes the oldest notification when all on screen are persist", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ maxSnack: 1 });

    add(() => {
      result.current.addNoti("Pinned", { persist: true });
      result.current.addNoti("Next");
    });
    advance(transition);

    expect(shown()).toEqual(["Next"]);
  });

  it("hides notifications after autoHideDuration", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ autoHideDuration: 1000 });
    /** Callback for when the notification leaves. */
    const onLeave = vi.fn();

    add(() => {
      result.current.addNoti("Brief", { onLeave });
    });
    advance(999);
    expect(shown()).toEqual(["Brief"]);

    advance(1);
    expect(onLeave).not.toHaveBeenCalled();
    advance(transition);
    expect(shown()).toEqual([]);
    expect(onLeave).toHaveBeenCalledOnce();
  });

  it("hides after 5 seconds by default", () => {
    /** The rendered hook. */
    const { result } = renderNoti();

    add(() => {
      result.current.addNoti("Default");
    });
    advance(4999);
    expect(shown()).toEqual(["Default"]);

    advance(1);
    advance(transition);
    expect(shown()).toEqual([]);
  });

  it("lets a notification's autoHideDuration override the provider's", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ autoHideDuration: 1000 });

    add(() => {
      result.current.addNoti("Longer", { autoHideDuration: 3000 });
      result.current.addNoti("Kept", { autoHideDuration: null });
    });
    advance(1000);
    advance(transition);
    expect(shown()).toEqual(["Longer", "Kept"]);

    advance(2000);
    advance(transition);
    expect(shown()).toEqual(["Kept"]);
  });

  it("never hides persist notifications by themselves", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ autoHideDuration: 1000 });

    add(() => {
      result.current.addNoti("Pinned", { persist: true });
    });
    advance(60_000);

    expect(shown()).toEqual(["Pinned"]);
  });

  it("pauses the timer while the notification is hovered", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ autoHideDuration: 1000 });
    add(() => {
      result.current.addNoti("Hovered");
    });
    /** The snack's root, which listens for the pointer. */
    const snack = document.querySelector(`.${notiProviderClasses.snack}`)!;

    fireEvent.mouseEnter(snack);
    advance(5000);
    expect(shown()).toEqual(["Hovered"]);

    fireEvent.mouseLeave(snack);
    advance(500);
    advance(transition);
    expect(shown()).toEqual([]);
  });

  it("drops a duplicate message with preventDuplicate", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ preventDuplicate: true });

    add(() => {
      result.current.addNoti("Same");
      result.current.addNoti("Same", { commit: true });
      result.current.addNoti("Other");
    });

    expect(shown()).toEqual(["Same", "Other"]);
    expect(result.current.committedNoti).toHaveLength(1);
  });

  it("drops a duplicate of a queued message with preventDuplicate", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ maxSnack: 1, preventDuplicate: true });

    add(() => {
      result.current.addNoti("First");
      result.current.addNoti("Queued");
      result.current.addNoti("Queued");
    });
    advance(transition);
    expect(shown()).toEqual(["Queued"]);

    act(() => result.current.closeNoti());
    advance(transition);
    expect(shown()).toEqual([]);
  });

  it("shows a message again once the first has closed with preventDuplicate", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ preventDuplicate: true });
    /** The first notification's key. */
    let key: number | string = "";

    add(() => {
      key = result.current.addNoti("Again");
    });
    act(() => result.current.closeNoti(key));
    add(() => {
      result.current.addNoti("Again");
    });
    advance(transition);

    expect(shown()).toEqual(["Again"]);
  });

  it("shows duplicates without preventDuplicate", () => {
    /** The rendered hook. */
    const { result } = renderNoti();

    add(() => {
      result.current.addNoti("Same");
      result.current.addNoti("Same");
    });

    expect(shown()).toEqual(["Same", "Same"]);
  });

  it("closeNoti closes only the notification with the key", () => {
    /** The rendered hook. */
    const { result } = renderNoti();
    /** The first notification's key. */
    let key: number | string = "";

    add(() => {
      key = result.current.addNoti("First");
      result.current.addNoti("Second");
    });
    act(() => result.current.closeNoti(key));
    advance(transition);

    expect(shown()).toEqual(["Second"]);
  });

  it("closeNoti drops a queued notification with the key", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ maxSnack: 1 });
    /** The queued notification's key. */
    let key: number | string = "";

    add(() => {
      result.current.addNoti("Shown", { persist: true });
      key = result.current.addNoti("Queued");
    });
    act(() => result.current.closeNoti(key));
    advance(transition);

    expect(shown()).toEqual([]);
    expect(screen.queryByText("Queued")).toBeNull();
  });

  it("closeNoti without a key closes every notification and empties the queue", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ maxSnack: 2 });
    /** Callbacks for when each notification leaves. */
    const onLeave = vi.fn();

    add(() => {
      result.current.addNoti("First", { onLeave, persist: true });
      result.current.addNoti("Second", { onLeave, persist: true });
      result.current.addNoti("Queued", { onLeave });
    });
    act(() => result.current.closeNoti());
    expect(onLeave).not.toHaveBeenCalled();

    advance(transition);
    expect(shown()).toEqual([]);
    expect(onLeave).toHaveBeenCalledTimes(2);
  });

  it("closes on Escape but not on a click elsewhere", () => {
    /** The rendered hook. */
    const { result } = renderNoti();
    add(() => {
      result.current.addNoti("Escapable", { persist: true });
    });

    fireEvent.click(document.body);
    advance(transition);
    expect(shown()).toEqual(["Escapable"]);

    fireEvent.keyDown(document, { key: "Escape" });
    advance(transition);
    expect(shown()).toEqual(["Escapable"]);

    fireEvent.keyDown(screen.getByText("Escapable"), { key: "Escape" });
    advance(transition);
    expect(shown()).toEqual([]);
  });

  it("keeps a notification with an action open unless it sets a duration", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ autoHideDuration: 1000 });

    add(() => {
      result.current.addNoti("Undo?", {
        action: <button type="button">Undo</button>,
      });
      result.current.addNoti("Retry?", {
        action: <button type="button">Retry</button>,
        autoHideDuration: 1000,
      });
    });
    advance(1000);
    advance(transition);
    advance(60_000);

    expect(shown()).toEqual(["Undo?Undo"]);
  });

  it("doesn't animate with reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    /** The rendered hook. */
    const { result } = renderNoti({ autoHideDuration: 1000 });

    add(() => {
      result.current.addNoti("Still");
    });
    advance(1000);
    advance(1);

    expect(shown()).toEqual([]);
    vi.mocked(window.matchMedia).mockRestore();
  });

  it("calls a notification's onClick when it is clicked", () => {
    /** The rendered hook. */
    const { result } = renderNoti();
    /** The click callback. */
    const onClick = vi.fn();
    add(() => {
      result.current.addNoti("Clickable", { onClick });
    });

    fireEvent.click(screen.getByText("Clickable"));

    expect(onClick).toHaveBeenCalledOnce();

    fireEvent.click(
      screen.getByRole("button", { name: "Dismiss notification" })
    );
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("shows a key already on screen or queued only once", () => {
    /** The rendered hook. */
    const { result } = renderNoti();

    add(() => {
      result.current.addNoti("First", { key: "a" });
      result.current.addNoti("Again", { key: "a" });
      result.current.addNoti("Second", { key: "b" });
      result.current.addNoti("Second again", { key: "b" });
    });

    expect(shown()).toEqual(["First", "Second"]);
  });

  it("announces errors as alerts and the rest as statuses", () => {
    /** The rendered hook. */
    const { result } = renderNoti();

    add(() => {
      result.current.addNoti("Saved", { variant: "success" });
      result.current.addErrorNoti(new Error("Failed"));
    });

    expect(screen.getByRole("status")).toHaveTextContent("Saved");
    expect(screen.getByRole("alert")).toHaveTextContent("Failed");
  });

  it("commits to the drawer even after the notification has left", () => {
    /** The rendered hook. */
    const { result } = renderNoti({ autoHideDuration: 1000 });

    add(() => {
      result.current.addNoti("Kept for later", { commit: true });
    });
    advance(1000);
    advance(transition);
    expect(shown()).toEqual([]);

    act(() => result.current.toggleDrawerOpen(true));
    advance(transition);

    expect(screen.getByRole("dialog")).toHaveTextContent("Kept for later");
  });
});
