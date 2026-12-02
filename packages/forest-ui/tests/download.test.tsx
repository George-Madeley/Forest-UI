import { PropsWithChildren } from "react";
import { MemoryRouter, useLocation } from "react-router";
import { describe, expect, it, vi } from "vitest";

import useDownload from "../src/hooks/useDownload";
import DownloadProvider from "../src/providers/DownloadProvider";
import { renderHook } from "./utils/render";

/**
 * Provides a memory router and the download provider.
 *
 * @param props - The children.
 * @returns The children inside both providers.
 */
function wrapper(props: PropsWithChildren) {
  return (
    <MemoryRouter initialEntries={["/reports"]}>
      <DownloadProvider>{props.children}</DownloadProvider>
    </MemoryRouter>
  );
}

/**
 * Records the anchor's href and download at each click, and stops jsdom from
 * trying to navigate.
 *
 * @returns The recorded clicks.
 */
const spyOnClicks = () => {
  /** The anchor state at each click. */
  const clicks: { href: string; download: string; hidden: boolean }[] = [];
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
    this: HTMLAnchorElement
  ) {
    clicks.push({
      href: this.getAttribute("href") ?? "",
      download: this.download,
      hidden: this.style.display === "none",
    });
  });
  return clicks;
};

describe("useDownload with DownloadProvider", () => {
  it("clicks a hidden link pointed at the file, with its filename", () => {
    /** The recorded clicks. */
    const clicks = spyOnClicks();
    /** The rendered hook. */
    const { result } = renderHook(() => useDownload(), { wrapper });

    /** Whether the download was started. */
    const started = result.current("/files/report.csv", "report.csv");

    expect(started).toBe(true);
    expect(clicks).toEqual([
      { href: "/files/report.csv", download: "report.csv", hidden: true },
    ]);
  });

  it("clears the link after each download", () => {
    spyOnClicks();
    /** The rendered hook. */
    const { result } = renderHook(() => useDownload(), { wrapper });

    result.current("/files/report.csv", "report.csv");

    /** The hidden link. */
    const anchor = document.querySelector<HTMLAnchorElement>(
      'a[style*="display: none"]'
    );
    expect(anchor).toHaveAttribute("href", "");
    expect(anchor?.download).toBe("");
  });

  it("downloads several files in turn", () => {
    /** The recorded clicks. */
    const clicks = spyOnClicks();
    /** The rendered hook. */
    const { result } = renderHook(() => useDownload(), { wrapper });

    result.current("/files/a.csv", "a.csv");
    result.current("/files/b.pdf", "b.pdf");

    expect(clicks.map(({ download }) => download)).toEqual(["a.csv", "b.pdf"]);
  });

  it("leaves the router where it is", () => {
    spyOnClicks();
    /** The rendered hooks. */
    const { result } = renderHook(
      () => ({ download: useDownload(), location: useLocation() }),
      { wrapper }
    );

    result.current.download("/files/report.csv", "report.csv");

    expect(result.current.location.pathname).toBe("/reports");
  });

  it("returns false once the provider has unmounted", () => {
    /** The recorded clicks. */
    const clicks = spyOnClicks();
    /** The rendered hook. */
    const { result, unmount } = renderHook(() => useDownload(), { wrapper });
    /** The handler from before the unmount. */
    const download = result.current;

    unmount();

    expect(download("/files/report.csv", "report.csv")).toBe(false);
    expect(clicks).toEqual([]);
  });

  it("keeps the handler stable across renders", () => {
    /** The rendered hook. */
    const { result, rerender } = renderHook(() => useDownload(), { wrapper });
    /** The handler from the first render. */
    const first = result.current;

    rerender();

    expect(result.current).toBe(first);
  });
});
