import { ReactNode, useContext, useEffect, useState } from "react";
import {
  createMemoryRouter,
  Link,
  Outlet,
  RouterProvider,
  useLocation,
} from "react-router";
import { describe, expect, it, vi } from "vitest";

import blockerContext, { BlockerItem } from "../src/contexts/blockerContext";
import useBlocker from "../src/hooks/useBlocker";
import BlockerProvider from "../src/providers/BlockerProvider";
import { render, renderHook, screen, userEvent, waitFor } from "./utils/render";

/**
 * Shows the current pathname.
 *
 * @returns The pathname.
 */
function Pathname() {
  return <output>{useLocation().pathname}</output>;
}

/**
 * Renders a memory router at `/` whose page holds `page` and a link to
 * `/other`, inside a BlockerProvider.
 *
 * @param page - Extra content of the `/` page, e.g. components that block.
 */
const renderRouter = (page: ReactNode) => {
  /** Router with the two pages. */
  const router = createMemoryRouter([
    {
      element: (
        <BlockerProvider>
          <Pathname />
          <Outlet />
        </BlockerProvider>
      ),
      children: [
        {
          path: "/",
          element: (
            <>
              {page}
              <Link to="/other">Other</Link>
            </>
          ),
        },
        { path: "/other", element: <p>Other page</p> },
      ],
    },
  ]);
  return render(<RouterProvider router={router} />);
};

/**
 * Registers a blocker.
 *
 * @param props - The blocker's tag, condition and handler.
 * @param props.tag - The blocker's tag.
 * @param props.condition - Whether to block a navigation.
 * @param props.onBlock - Decides what to do with a blocked navigation.
 * @param props.beforeUnload - Whether to block unloading the page.
 * @returns Nothing.
 */
function Block(props: {
  tag: string;
  condition: BlockerItem["condition"];
  onBlock: BlockerItem["onBlock"];
  beforeUnload?: BlockerItem["beforeUnload"];
}) {
  useBlocker(props.tag, props.condition, props.onBlock, {
    beforeUnload: props.beforeUnload,
  });
  return null;
}

/**
 * Clicks the link to `/other`.
 */
const navigate = () =>
  userEvent.click(screen.getByRole("link", { name: "Other" }));

/**
 * Gets the current pathname.
 *
 * @returns The pathname.
 */
const pathname = () => screen.getByRole("status").textContent;

/** Blocks every navigation. */
const always = () => true;
/** Blocks no navigation. */
const never = () => false;
/**
 * Cancels every blocked navigation.
 *
 * @returns Always `"reset"`.
 */
const resetAlways = async () => "reset" as const;

describe("useBlocker with BlockerProvider", () => {
  it("throws outside a BlockerProvider", () => {
    expect(() => renderHook(() => useBlocker("tag", always, vi.fn()))).toThrow(
      /BlockerProvider/
    );
  });

  it("lets navigation through without blockers", async () => {
    renderRouter(null);

    await navigate();

    expect(pathname()).toBe("/other");
  });

  it("lets navigation through when no condition matches", async () => {
    /** Handler that should not run. */
    const onBlock = vi.fn<BlockerItem["onBlock"]>();
    renderRouter(<Block condition={never} onBlock={onBlock} tag="a" />);

    await navigate();

    expect(pathname()).toBe("/other");
    expect(onBlock).not.toHaveBeenCalled();
  });

  it("passes the condition the navigation", async () => {
    /** Condition that records its arguments. */
    const condition = vi.fn(never);
    renderRouter(<Block condition={condition} onBlock={vi.fn()} tag="a" />);

    await navigate();

    expect(condition).toHaveBeenCalledWith(
      expect.objectContaining({
        currentLocation: expect.objectContaining({ pathname: "/" }),
        nextLocation: expect.objectContaining({ pathname: "/other" }),
      })
    );
  });

  it("stays put when onBlock resolves to reset", async () => {
    /** Handler that cancels the navigation. */
    const onBlock = vi.fn<BlockerItem["onBlock"]>(async () => "reset");
    renderRouter(<Block condition={always} onBlock={onBlock} tag="a" />);

    await navigate();

    await waitFor(() => expect(onBlock).toHaveBeenCalledOnce());
    expect(onBlock).toHaveBeenCalledWith(
      expect.objectContaining({ pathname: "/other" })
    );
    expect(pathname()).toBe("/");
  });

  it("navigates when onBlock resolves to proceed", async () => {
    renderRouter(
      <Block condition={always} onBlock={async () => "proceed"} tag="a" />
    );

    await navigate();

    await waitFor(() => expect(pathname()).toBe("/other"));
  });

  it("can block again after a reset", async () => {
    /** Handler that cancels the navigation. */
    const onBlock = vi.fn<BlockerItem["onBlock"]>(async () => "reset");
    renderRouter(<Block condition={always} onBlock={onBlock} tag="a" />);

    await navigate();
    await waitFor(() => expect(onBlock).toHaveBeenCalledOnce());
    await navigate();

    await waitFor(() => expect(onBlock).toHaveBeenCalledTimes(2));
    expect(pathname()).toBe("/");
  });

  it("uses the first registered blocker whose condition matches", async () => {
    /** Handler of the first blocker, which doesn't match. */
    const first = vi.fn<BlockerItem["onBlock"]>(async () => "proceed");
    /** Handler of the second blocker, which matches. */
    const second = vi.fn<BlockerItem["onBlock"]>(async () => "reset");
    /** Handler of the third blocker, which also matches. */
    const third = vi.fn<BlockerItem["onBlock"]>(async () => "proceed");
    renderRouter(
      <>
        <Block condition={never} onBlock={first} tag="first" />
        <Block condition={always} onBlock={second} tag="second" />
        <Block condition={always} onBlock={third} tag="third" />
      </>
    );

    await navigate();

    await waitFor(() => expect(second).toHaveBeenCalledOnce());
    expect(first).not.toHaveBeenCalled();
    expect(third).not.toHaveBeenCalled();
    expect(pathname()).toBe("/");
  });

  it("stops blocking once the blocking component unmounts", async () => {
    /** Handler that cancels the navigation. */
    const onBlock = vi.fn<BlockerItem["onBlock"]>(async () => "reset");
    /** Router whose `/` page blocks, and whose `/free` page doesn't. */
    const router = createMemoryRouter([
      {
        element: (
          <BlockerProvider>
            <Pathname />
            <Outlet />
          </BlockerProvider>
        ),
        children: [
          {
            path: "/",
            element: (
              <>
                <Block condition={always} onBlock={onBlock} tag="a" />
                <p>Blocking page</p>
              </>
            ),
          },
          { path: "/free", element: <Link to="/other">Other</Link> },
          { path: "/other", element: <p>Other page</p> },
        ],
      },
    ]);
    render(<RouterProvider router={router} />);
    onBlock.mockResolvedValueOnce("proceed");
    await router.navigate("/free");
    await waitFor(() => expect(pathname()).toBe("/free"));

    await navigate();

    expect(pathname()).toBe("/other");
    expect(onBlock).toHaveBeenCalledOnce();
  });

  it("stops blocking after unsubscribe", async () => {
    /**
     * Registers a blocker, with a button that unsubscribes it.
     *
     * @returns The button.
     */
    function Unsubscribing() {
      /** Removes the blocker. */
      const unsubscribe = useBlocker("a", always, resetAlways);
      return (
        <button onClick={unsubscribe} type="button">
          Stop blocking
        </button>
      );
    }
    renderRouter(<Unsubscribing />);

    await userEvent.click(
      screen.getByRole("button", { name: "Stop blocking" })
    );
    await navigate();

    expect(pathname()).toBe("/other");
  });

  it("resets the router and reports the error when onBlock rejects", async () => {
    /** Console errors, where the rejection is reported. */
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    /** Handler that fails once, then lets navigation through. */
    const onBlock = vi
      .fn<BlockerItem["onBlock"]>()
      .mockRejectedValueOnce(new Error("save failed"))
      .mockResolvedValue("proceed");
    renderRouter(<Block condition={always} onBlock={onBlock} tag="a" />);

    await navigate();
    await waitFor(() =>
      expect(error).toHaveBeenCalledWith(
        expect.anything(),
        new Error("save failed")
      )
    );
    expect(pathname()).toBe("/");

    await navigate();

    await waitFor(() => expect(pathname()).toBe("/other"));
    error.mockRestore();
  });

  it("stays unsubscribed when re-rendered with inline handlers", async () => {
    /**
     * Registers a blocker with new handler functions on every render, with a
     * button that unsubscribes it and re-renders.
     *
     * @returns The button.
     */
    function Unsubscribing() {
      /** Number of clicks, which re-render the component. */
      const [clicks, setClicks] = useState(0);
      /** Removes the blocker. */
      const unsubscribe = useBlocker(
        "a",
        () => true,
        async () => "reset"
      );
      return (
        <button
          onClick={() => {
            unsubscribe();
            setClicks((count) => count + 1);
          }}
          type="button"
          value={clicks}
        >
          Stop blocking
        </button>
      );
    }
    renderRouter(<Unsubscribing />);

    await userEvent.click(
      screen.getByRole("button", { name: "Stop blocking" })
    );
    await navigate();

    expect(pathname()).toBe("/other");
  });

  it("rejects a second blocker with the same tag", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});

    renderRouter(
      <>
        <Block condition={always} onBlock={resetAlways} tag="same" />
        <Block condition={always} onBlock={resetAlways} tag="same" />
      </>
    );

    expect(
      await screen.findByText('A blocker with tag "same" already exists.')
    ).toBeInTheDocument();
  });

  describe("beforeUnload", () => {
    /**
     * Fires `beforeunload` on the window.
     *
     * @returns Whether a listener cancelled it, which shows the prompt.
     */
    const unload = () => {
      /** The event, cancelable like the browser's. */
      const event = new Event("beforeunload", { cancelable: true });
      window.dispatchEvent(event);
      return event.defaultPrevented;
    };

    it.each([
      ["true", true, true],
      ["a function returning true", () => true, true],
      ["a function returning false", () => false, false],
      ["false", false, false],
      ["unset", undefined, false],
    ])("blocks unloading when it is %s: %s", (_, beforeUnload, blocked) => {
      renderRouter(
        <Block
          beforeUnload={beforeUnload}
          condition={always}
          onBlock={resetAlways}
          tag="form"
        />
      );

      expect(unload()).toBe(blocked);
    });

    it("blocks when any registered blocker asks to", () => {
      renderRouter(
        <>
          <Block condition={always} onBlock={resetAlways} tag="a" />
          <Block
            beforeUnload
            condition={always}
            onBlock={resetAlways}
            tag="b"
          />
        </>
      );

      expect(unload()).toBe(true);
    });

    it("uses the latest beforeUnload", async () => {
      /**
       * Blocks unloading once its button is clicked.
       *
       * @returns The button.
       */
      function Dirty() {
        /** Whether the button was clicked. */
        const [dirty, setDirty] = useState(false);
        /**
         * Blocks while edited.
         *
         * @returns Whether the button was clicked.
         */
        const beforeUnload = () => dirty;
        useBlocker("form", always, resetAlways, { beforeUnload });
        return (
          <button onClick={() => setDirty(true)} type="button">
            Edit
          </button>
        );
      }
      renderRouter(<Dirty />);

      expect(unload()).toBe(false);
      await userEvent.click(screen.getByRole("button", { name: "Edit" }));
      expect(unload()).toBe(true);
    });

    it("stops listening once the last blocker unmounts", async () => {
      /** Spies on the listeners added to the window. */
      const add = vi.spyOn(window, "addEventListener");
      /** Spies on the listeners removed from the window. */
      const remove = vi.spyOn(window, "removeEventListener");
      renderRouter(
        <Block
          beforeUnload
          condition={() => false}
          onBlock={resetAlways}
          tag="form"
        />
      );

      await navigate();

      expect(unload()).toBe(false);
      /** The `beforeunload` listener the provider added. */
      const listener = add.mock.calls.find(
        ([type]) => type === "beforeunload"
      )?.[1];
      expect(listener).toBeDefined();
      expect(remove).toHaveBeenCalledWith("beforeunload", listener);
    });

    it("stops listening when the provider unmounts", () => {
      /** Spies on the listeners removed from the window. */
      const remove = vi.spyOn(window, "removeEventListener");
      /**
       * Registers a blocker and never removes it.
       *
       * @returns Nothing.
       */
      function Leaky() {
        /** The provider's registry. */
        const context = useContext(blockerContext);
        useEffect(() => {
          context?.add("leaky", { condition: always, onBlock: resetAlways });
        }, [context]);
        return null;
      }
      /** The rendered router. */
      const { unmount } = renderRouter(<Leaky />);

      unmount();

      expect(remove).toHaveBeenCalledWith("beforeunload", expect.any(Function));
    });
  });
});
