import { createTheme } from "@mui/material/styles";
import { createRef, useRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  fireEvent,
  renderWithProviders,
  screen,
  userEvent,
} from "../../../tests/utils/render";
import ScrollToTop, { ScrollToTopProps } from "./ScrollToTop";
import scrollToTopClasses, { scrollToTopName } from "./scrollToTopClasses";

/**
 * Sets the window's scroll position, which jsdom keeps read-only.
 *
 * @param top - The scroll position.
 */
const setScrollY = (top: number) =>
  Object.defineProperty(window, "scrollY", { configurable: true, value: top });

/**
 * Scrolls the window to a position and tells listeners.
 *
 * @param top - The new scroll position.
 */
const scrollWindow = (top: number) =>
  act(() => {
    setScrollY(top);
    fireEvent.scroll(window);
  });

/**
 * Makes `(prefers-reduced-motion: reduce)` match.
 */
const preferReducedMotion = () => {
  window.matchMedia = vi.fn((query: string) => ({
    matches: query.includes("prefers-reduced-motion: reduce"),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
};

/**
 * A scrolling container with a `ScrollToTop` targeting it.
 *
 * @param props - Props of the button.
 * @returns The container and the button.
 */
function ScrollingBox(props: ScrollToTopProps) {
  /** The container that scrolls. */
  const ref = useRef<HTMLDivElement>(null);
  return (
    <>
      <div data-testid="scroller" ref={ref} />
      <ScrollToTop target={ref} {...props} />
    </>
  );
}

/** The setup's `matchMedia` stub, which `preferReducedMotion` replaces. */
const { matchMedia } = window;

describe("ScrollToTop", () => {
  beforeEach(() => {
    setScrollY(0);
    window.scrollTo = vi.fn();
  });

  afterEach(() => {
    window.matchMedia = matchMedia;
  });

  it("is hidden until the window scrolls past the threshold", () => {
    renderWithProviders(<ScrollToTop />);
    expect(screen.queryByRole("button")).toBeNull();

    scrollWindow(200);
    expect(screen.queryByRole("button")).toBeNull();

    scrollWindow(201);
    expect(screen.getByRole("button", { name: "Scroll to top" })).toHaveClass(
      scrollToTopClasses.root
    );
  });

  it("shows on mount when already scrolled", () => {
    setScrollY(500);

    renderWithProviders(<ScrollToTop />);

    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("takes a custom threshold", () => {
    renderWithProviders(<ScrollToTop threshold={50} />);

    scrollWindow(51);

    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("scrolls the window back to the top smoothly", async () => {
    setScrollY(500);
    renderWithProviders(<ScrollToTop />);

    await userEvent.click(screen.getByRole("button"));

    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: "smooth",
    });
  });

  it("scrolls instantly when the user prefers reduced motion", async () => {
    preferReducedMotion();
    setScrollY(500);
    renderWithProviders(<ScrollToTop />);

    await userEvent.click(screen.getByRole("button"));

    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "auto" });
  });

  it("follows and scrolls the target instead of the window", async () => {
    renderWithProviders(<ScrollingBox />);
    /** The scrolling container. */
    const scroller = screen.getByTestId("scroller");
    scroller.scrollTo = vi.fn();

    scrollWindow(500);
    expect(screen.queryByRole("button")).toBeNull();

    act(() => {
      scroller.scrollTop = 300;
      fireEvent.scroll(scroller);
    });
    await userEvent.click(screen.getByRole("button"));

    expect(scroller.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: "smooth",
    });
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("moves focus to the page's body, until focus moves on", async () => {
    setScrollY(500);
    renderWithProviders(
      <>
        <a href="#top">Home</a>
        <ScrollToTop />
      </>
    );
    screen.getByRole("button").focus();

    await userEvent.keyboard("{Enter}");

    expect(document.body).toHaveFocus();
    act(() => screen.getByRole("link", { name: "Home" }).focus());
    expect(document.body).not.toHaveAttribute("tabindex");
  });

  it("moves focus to the target", async () => {
    renderWithProviders(<ScrollingBox />);
    /** The scrolling container. */
    const scroller = screen.getByTestId("scroller");
    scroller.scrollTo = vi.fn();
    act(() => {
      scroller.scrollTop = 300;
      fireEvent.scroll(scroller);
    });
    screen.getByRole("button").focus();

    await userEvent.keyboard("{Enter}");

    expect(scroller).toHaveFocus();
    expect(scroller).toHaveAttribute("tabindex", "-1");
  });

  it("calls onClick, and doesn't scroll when it prevents the default", async () => {
    setScrollY(500);
    /** Click handler that cancels the scroll. */
    const onClick = vi.fn((event: { preventDefault: () => void }) =>
      event.preventDefault()
    );
    renderWithProviders(<ScrollToTop onClick={onClick} />);

    await userEvent.click(screen.getByRole("button"));

    expect(onClick).toHaveBeenCalledOnce();
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("takes a custom icon and label", () => {
    setScrollY(500);

    renderWithProviders(
      <ScrollToTop aria-label="Back up">
        <svg data-testid="icon" />
      </ScrollToTop>
    );

    expect(screen.getByRole("button", { name: "Back up" })).toContainElement(
      screen.getByTestId("icon")
    );
  });

  it("forwards the ref to the button", () => {
    setScrollY(500);
    /** Ref for the button. */
    const ref = createRef<HTMLButtonElement>();

    renderWithProviders(<ScrollToTop ref={ref} />);

    expect(ref.current).toBe(screen.getByRole("button"));
  });

  it("reads default props from the theme", () => {
    setScrollY(100);

    renderWithProviders(<ScrollToTop />, {
      theme: createTheme({
        components: { [scrollToTopName]: { defaultProps: { threshold: 50 } } },
      }),
    });

    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("adds classes to its slots", () => {
    renderWithProviders(<ScrollToTop classes={{ root: "mine" }} />);
    scrollWindow(201);

    expect(document.querySelector(`.${scrollToTopClasses.root}`)).toHaveClass(
      "mine"
    );
  });
});

describe("ScrollToTop accessibility", () => {
  afterEach(() => {
    setScrollY(0);
  });

  it("has no violations when shown", async () => {
    setScrollY(500);
    renderWithProviders(<ScrollToTop />);

    await expectNoA11yViolations();
  });
});
