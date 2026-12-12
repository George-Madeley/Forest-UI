import { PropsWithChildren } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  render,
  renderHook,
  screen,
  userEvent,
  within,
} from "../../../tests/utils/render";
import useNoti from "../../hooks/useNoti";
import NotiProvider from "../../providers/NotiProvider";
import NotiDrawer from "./NotiDrawer";
import notiDrawerClasses from "./notiDrawerClasses";

/**
 * Renders an open drawer inside a NotiProvider whose own drawer is disabled.
 *
 * @returns The notification functions.
 */
const renderDrawer = () => {
  /**
   * Provides the notifications and the open drawer.
   *
   * @param props - The children.
   * @returns The children beside the drawer.
   */
  const wrapper = (props: PropsWithChildren) => (
    <NotiProvider disableNotiDrawer>
      {props.children}
      <NotiDrawer data-testid="drawer" open />
    </NotiProvider>
  );
  return renderHook(() => useNoti(), { wrapper }).result;
};

/**
 * Gets the drawer's notification items, in display order.
 *
 * @returns The items.
 */
const items = () => [
  ...screen
    .getByTestId("drawer")
    .querySelectorAll<HTMLElement>(`.${notiDrawerClasses.item}`),
];

describe("NotiDrawer", () => {
  it("shows the title and an empty state, with Clear disabled", () => {
    renderDrawer();

    expect(screen.getByText("Notifications")).toHaveClass(
      notiDrawerClasses.title
    );
    expect(screen.getByText("No notifications")).toHaveClass(
      notiDrawerClasses.empty
    );
    expect(screen.getByRole("button", { name: "Clear" })).toBeDisabled();
  });

  it("lists committed notifications, newest first, with their severity", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    /** The notification functions. */
    const result = renderDrawer();

    vi.setSystemTime(1_000);
    act(() => {
      result.current.addNoti("Older", { commit: true, variant: "warning" });
    });
    vi.setSystemTime(2_000);
    act(() => {
      result.current.addNoti("Newer", { commit: true, variant: "error" });
    });
    vi.useRealTimers();

    expect(
      items().map(
        (item) =>
          item.querySelector(`.${notiDrawerClasses.itemMessage}`)?.textContent
      )
    ).toEqual(["Newer", "Older"]);
    expect(items()[0]).toHaveClass("MuiAlert-colorError");
    expect(items()[1]).toHaveClass("MuiAlert-colorWarning");
    expect(screen.queryByText("No notifications")).toBeNull();
  });

  it("prefixes the code to text messages", () => {
    /** The notification functions. */
    const result = renderDrawer();

    act(() => {
      result.current.addNoti("Timed out", { code: 504, commit: true });
    });

    expect(within(items()[0]).getByText("[Code: 504] - Timed out")).toHaveClass(
      notiDrawerClasses.itemMessage
    );
  });

  it("renders element messages as they are", () => {
    /** The notification functions. */
    const result = renderDrawer();

    act(() => {
      result.current.addNoti(<strong>Bold</strong>, { code: 1, commit: true });
    });

    expect(within(items()[0]).getByText("Bold").tagName).toBe("STRONG");
  });

  it("renders a notification's action, calling a function with its key", () => {
    /** Builds the action. */
    const action = vi.fn(() => <button type="button">Retry</button>);
    /** The notification functions. */
    const result = renderDrawer();
    /** The notification's key. */
    let key: unknown;

    act(() => {
      key = result.current.addNoti("Failed", { action, commit: true });
    });

    expect(
      within(items()[0]).getByRole("button", { name: "Retry" })
    ).toBeInTheDocument();
    expect(action).toHaveBeenCalledWith(key);
  });

  it("removes one notification with its Close button", async () => {
    /** The notification functions. */
    const result = renderDrawer();
    act(() => {
      result.current.addNoti("First", { commit: true });
      result.current.addNoti("Second", { commit: true });
    });

    await userEvent.click(
      within(
        items().find((item) => item.textContent?.includes("First"))!
      ).getByRole("button", { name: "Close" })
    );

    expect(result.current.committedNoti.map(({ message }) => message)).toEqual([
      "Second",
    ]);
  });

  it("removes every notification with Clear", async () => {
    /** The notification functions. */
    const result = renderDrawer();
    act(() => {
      result.current.addNoti("First", { commit: true });
      result.current.addNoti("Second", { commit: true });
    });

    await userEvent.click(screen.getByRole("button", { name: "Clear" }));

    expect(result.current.committedNoti).toEqual([]);
    expect(screen.getByText("No notifications")).toBeInTheDocument();
  });

  it("closes the provider's drawer from the close button", async () => {
    /** The notification functions. */
    const { result } = renderHook(() => useNoti(), {
      /**
       * Provides the notifications with the built-in drawer.
       *
       * @param props - The children.
       * @returns The children inside the provider.
       */
      wrapper: (props: PropsWithChildren) => (
        <NotiProvider>{props.children}</NotiProvider>
      ),
    });
    act(() => result.current.toggleDrawerOpen(true));

    await userEvent.click(
      await screen.findByRole("button", { name: "Close notifications" })
    );

    expect(result.current.drawerOpen).toBe(false);
  });

  it("closes the provider's drawer on Escape", async () => {
    /** The notification functions. */
    const { result } = renderHook(() => useNoti(), {
      /**
       * Provides the notifications with the built-in drawer.
       *
       * @param props - The children.
       * @returns The children inside the provider.
       */
      wrapper: (props: PropsWithChildren) => (
        <NotiProvider>{props.children}</NotiProvider>
      ),
    });
    act(() => result.current.toggleDrawerOpen(true));
    expect(
      await screen.findByRole("button", { name: "Close notifications" })
    ).toBeInTheDocument();

    await userEvent.keyboard("{Escape}");

    expect(result.current.drawerOpen).toBe(false);
  });

  it("keeps the consumer's className on the root", () => {
    renderHook(() => useNoti(), {
      /**
       * Provides the notifications and a drawer with a class.
       *
       * @param props - The children.
       * @returns The children beside the drawer.
       */
      wrapper: (props: PropsWithChildren) => (
        <NotiProvider disableNotiDrawer>
          {props.children}
          <NotiDrawer className="mine" data-testid="drawer" open />
        </NotiProvider>
      ),
    });

    expect(screen.getByTestId("drawer")).toHaveClass(
      notiDrawerClasses.root,
      "mine"
    );
  });

  it("prefixes a code of 0", () => {
    /** The notification functions. */
    const result = renderDrawer();
    act(() => {
      result.current.addNoti("Zero", { commit: true, code: 0 });
    });

    expect(items()[0]).toHaveTextContent("[Code: 0] - Zero");
  });

  it("formats the time in the user's locale", () => {
    /** Spy on time formatting. */
    const format = vi.spyOn(Date.prototype, "toLocaleTimeString");
    /** The notification functions. */
    const result = renderDrawer();
    act(() => {
      result.current.addNoti("Now", { commit: true });
    });

    expect(format).toHaveBeenCalled();
    expect(format.mock.calls.every((args) => args[0] === undefined)).toBe(true);
    format.mockRestore();
  });

  it("describes each Close button with its notification", () => {
    /** The notification functions. */
    const result = renderDrawer();
    act(() => {
      result.current.addNoti("First", { commit: true });
    });

    expect(
      within(items()[0]).getByRole("button", { name: "Close" })
    ).toHaveAccessibleDescription("First");
  });

  it("adds classes to its slots", () => {
    render(
      <NotiProvider disableNotiDrawer>
        <NotiDrawer classes={{ root: "mine", title: "other" }} open />
      </NotiProvider>
    );

    expect(document.querySelector(`.${notiDrawerClasses.root}`)).toHaveClass(
      "mine"
    );
    expect(document.querySelector(`.${notiDrawerClasses.title}`)).toHaveClass(
      "other"
    );
  });
});

describe("NotiDrawer dialog name", () => {
  it("names the dialog after its title", () => {
    renderDrawer();

    expect(
      screen.getByRole("dialog", { name: "Notifications" })
    ).toBeInTheDocument();
  });

  it.each([
    ["an object", { "data-testid": "paper" }],
    ["a function", () => ({ "data-testid": "paper" })],
  ])("keeps paper slot props given as %s", (_, paper) => {
    render(
      <NotiProvider disableNotiDrawer>
        <NotiDrawer open slotProps={{ paper }} />
      </NotiProvider>
    );

    expect(screen.getByTestId("paper")).toHaveAccessibleName("Notifications");
  });
});

describe("NotiDrawer accessibility", () => {
  it("has no violations when empty", async () => {
    renderDrawer();

    await expectNoA11yViolations();
  });

  it("has no violations with notifications", async () => {
    /** The notification functions. */
    const result = renderDrawer();
    act(() => {
      result.current.addNoti("Saved", { commit: true, variant: "success" });
      result.current.addNoti("Failed", { commit: true, variant: "error" });
    });

    await expectNoA11yViolations();
  });
});
