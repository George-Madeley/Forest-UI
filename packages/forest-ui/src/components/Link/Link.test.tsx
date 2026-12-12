import { createTheme } from "@mui/material/styles";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  createTestRouter,
  fireEvent,
  render,
  renderWithProviders,
  screen,
} from "../../../tests/utils/render";
import Link from "./Link";
import linkClasses from "./linkClasses";

/**
 * Gets the link.
 *
 * @returns The anchor.
 */
const link = () => screen.getByRole("link", { name: "Devices" });

/**
 * Clicks the link, then cancels whatever default action is left, as jsdom
 * can't navigate to another document. Runs after React's handlers.
 *
 * @param init - The click's event properties.
 * @returns Whether the link left the default action to the browser.
 */
const clickLink = (init?: MouseEventInit) => {
  /** Whether the default action was still pending after React's handlers. */
  let leftToBrowser = false;
  /**
   * Records whether the default action is still pending, then cancels it.
   *
   * @param event - The click.
   */
  const cancel = (event: Event) => {
    leftToBrowser = !event.defaultPrevented;
    event.preventDefault();
  };
  window.addEventListener("click", cancel);
  fireEvent.click(link(), init);
  window.removeEventListener("click", cancel);
  return leftToBrowser;
};

/**
 * Renders the link inside a stub router.
 *
 * @param props - Extra link props.
 * @returns The router's navigate mock and the click callback.
 */
const renderRouted = (props: Partial<Parameters<typeof Link>[0]> = {}) => {
  /** The stub router. */
  const router = createTestRouter();
  /** Click callback. */
  const onClick = vi.fn();
  renderWithProviders(
    <Link href="/devices?page=2#top" onClick={onClick} {...props}>
      Devices
    </Link>,
    { router }
  );
  return { navigate: router.navigate, onClick };
};

describe("Link", () => {
  it("has the root class and keeps the consumer's className", () => {
    renderWithProviders(
      <Link className="mine" href="/devices">
        Devices
      </Link>
    );

    expect(link()).toHaveClass(linkClasses.root, "mine");
  });

  it("reads default props from the theme", () => {
    /** The stub router. */
    const router = createTestRouter();
    renderWithProviders(<Link href="/devices">Devices</Link>, {
      router,
      theme: createTheme({
        components: { ForestLink: { defaultProps: { history: "replace" } } },
      }),
    });

    fireEvent.click(link());

    expect(router.navigate).toHaveBeenCalledWith("/devices", {
      history: "replace",
    });
  });

  it("renders an anchor with the href and other attributes", () => {
    render(
      <Link className="nav" href="/devices" title="All devices">
        Devices
      </Link>
    );

    expect(link()).toHaveAttribute("href", "/devices");
    expect(link()).toHaveAttribute("title", "All devices");
    expect(link()).toHaveClass("nav");
  });

  it("leaves navigation to the browser without a router", () => {
    /** Click callback. */
    const onClick = vi.fn();
    render(
      <Link href="/devices" onClick={onClick}>
        Devices
      </Link>
    );

    /** Whether the click's default action was left alone. */
    const notPrevented = clickLink();

    expect(notPrevented).toBe(true);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("navigates same-origin links through the router, keeping query and hash", () => {
    /** The router and callback. */
    const { navigate, onClick } = renderRouted();

    /** Whether the click's default action was left alone. */
    const notPrevented = clickLink();

    expect(notPrevented).toBe(false);
    expect(navigate).toHaveBeenCalledExactlyOnceWith("/devices?page=2#top", {
      history: undefined,
    });
    expect(onClick).toHaveBeenCalledOnce();
  });

  it.each(["push", "replace"] as const)(
    "passes history %s to the router",
    (history) => {
      /** The router. */
      const { navigate } = renderRouted({ history });

      clickLink();

      expect(navigate).toHaveBeenCalledWith(expect.any(String), { history });
    }
  );

  it("navigates for an explicit _self target", () => {
    /** The router. */
    const { navigate } = renderRouted({ target: "_self" });

    clickLink();

    expect(navigate).toHaveBeenCalledOnce();
  });

  it.each([
    ["a cross-origin link", { href: "https://example.com/devices" }, {}],
    ["a new-tab target", { target: "_blank" }, {}],
    ["a download link", { download: "devices.csv" }, {}],
    ["a middle click", {}, { button: 1 }],
    ["a meta click", {}, { metaKey: true }],
    ["a ctrl click", {}, { ctrlKey: true }],
    ["a shift click", {}, { shiftKey: true }],
    ["an alt click", {}, { altKey: true }],
  ])("leaves %s to the browser", (_case, props, click) => {
    /** The router and callback. */
    const { navigate, onClick } = renderRouted(props);

    /** Whether the click's default action was left alone. */
    const notPrevented = clickLink(click);

    expect(notPrevented).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("forwards the ref to the anchor", () => {
    /** Ref for the anchor. */
    const ref = createRef<HTMLAnchorElement>();

    render(
      <Link href="/devices" ref={ref}>
        Devices
      </Link>
    );

    expect(ref.current).toBe(link());
  });

  it("lets onClick cancel router navigation with preventDefault", () => {
    /** The rendered link, whose onClick cancels the navigation. */
    const { navigate } = renderRouted({
      /**
       * Cancels the navigation.
       *
       * @param event - The click event.
       */
      onClick: (event) => event.preventDefault(),
    });

    clickLink();

    expect(navigate).not.toHaveBeenCalled();
  });

  it("calls onClick before navigating", () => {
    /** Order of the calls. */
    const calls: string[] = [];
    /** The stub router. */
    const router = createTestRouter({
      navigate: vi.fn(() => {
        calls.push("navigate");
      }),
    });
    renderWithProviders(
      <Link href="/devices" onClick={() => calls.push("onClick")}>
        Devices
      </Link>,
      { router }
    );

    clickLink();

    expect(calls).toEqual(["onClick", "navigate"]);
  });

  it("has no accessibility violations", async () => {
    renderRouted();

    await expectNoA11yViolations();
  });

  it("adds classes to its slots", () => {
    renderWithProviders(
      <Link classes={{ root: "mine" }} href="/devices">
        Devices
      </Link>
    );

    expect(document.querySelector(`.${linkClasses.root}`)).toHaveClass("mine");
  });
});
