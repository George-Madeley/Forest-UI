import { PropsWithChildren } from "react";
import { MemoryRouter, useLocation } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DownloadAdapter, DownloadFile } from "../src/contexts/downloadContext";
import useDownload from "../src/hooks/useDownload";
import DownloadProvider from "../src/providers/DownloadProvider";
import { renderHook, waitFor } from "./utils/render";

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

  describe("with a Blob or bytes", () => {
    /** Object URLs created and revoked, in order. */
    let objectUrls: string[];

    /**
     * Stubs the object URL functions to record their calls.
     *
     * @returns The stubbed `revokeObjectURL`.
     */
    const stubObjectUrls = () => {
      objectUrls = [];
      /** Revokes nothing, but records the URL. */
      const revoke = vi.fn();
      Object.assign(URL, {
        /**
         * Gives each blob a numbered URL.
         *
         * @param blob - The blob.
         * @returns Its URL.
         */
        createObjectURL: (blob: Blob) => {
          objectUrls.push(`blob:${blob.type}`);
          return `blob:${objectUrls.length}`;
        },
        revokeObjectURL: revoke,
      });
      return revoke;
    };

    /** The environment's object URL functions, restored after each test. */
    const { createObjectURL, revokeObjectURL } = URL;

    afterEach(() => {
      vi.useRealTimers();
      Object.assign(URL, { createObjectURL, revokeObjectURL });
    });

    it("downloads a Blob through an object URL, revoked later", () => {
      vi.useFakeTimers();
      /** The recorded clicks. */
      const clicks = spyOnClicks();
      /** The stubbed revoke. */
      const revoke = stubObjectUrls();
      /** The rendered hook. */
      const { result } = renderHook(() => useDownload(), { wrapper });

      result.current(new Blob(["a,b"], { type: "text/csv" }), "data.csv");

      expect(clicks).toEqual([
        { href: "blob:1", download: "data.csv", hidden: true },
      ]);
      expect(objectUrls).toEqual(["blob:text/csv"]);
      expect(revoke).not.toHaveBeenCalled();
      vi.advanceTimersByTime(40_000);
      expect(revoke).toHaveBeenCalledWith("blob:1");
    });

    it("turns bytes into a Blob of the given type", () => {
      spyOnClicks();
      stubObjectUrls();
      /** The rendered hook. */
      const { result } = renderHook(() => useDownload(), { wrapper });

      result.current(new Uint8Array([1, 2]), "firmware.bin", {
        type: "application/octet-stream",
      });

      expect(objectUrls).toEqual(["blob:application/octet-stream"]);
    });
  });

  describe("with an adapter", () => {
    /**
     * Renders the hook inside a provider with the adapter.
     *
     * @param adapter - The adapter.
     * @returns The rendered hook.
     */
    const renderWithAdapter = (adapter: DownloadAdapter) =>
      renderHook(() => useDownload(), {
        /**
         * Provides a memory router and the download provider.
         *
         * @param props - The children.
         * @returns The children inside both providers.
         */
        wrapper: (props: PropsWithChildren) => (
          <MemoryRouter>
            <DownloadProvider adapter={adapter}>
              {props.children}
            </DownloadProvider>
          </MemoryRouter>
        ),
      });

    it("hands the file to the adapter instead of the link", async () => {
      /** The recorded clicks. */
      const clicks = spyOnClicks();
      /** Receives the files. */
      const adapter = vi.fn<(file: DownloadFile) => Promise<void>>(
        async () => {}
      );
      /** The rendered hook. */
      const { result } = renderWithAdapter(adapter);

      expect(
        result.current(new Uint8Array([1]), "a.bin", { type: "x/y" })
      ).toBe(true);

      await waitFor(() => expect(adapter).toHaveBeenCalledOnce());
      /** The file the adapter received. */
      const [file] = adapter.mock.calls[0];
      expect(file.filename).toBe("a.bin");
      expect(file.source).toBeInstanceOf(Blob);
      expect((file.source as Blob).type).toBe("x/y");
      expect(clicks).toEqual([]);
    });

    it("logs the adapter's errors", async () => {
      /** Silences and records the error. */
      const error = vi.spyOn(console, "error").mockImplementation(() => {});
      /** The rendered hook. */
      const { result } = renderWithAdapter(async () => {
        throw new Error("No storage permission");
      });

      result.current("/files/a.csv", "a.csv");

      await waitFor(() =>
        expect(error).toHaveBeenCalledWith(
          "DownloadProvider: adapter failed",
          new Error("No storage permission")
        )
      );
    });
  });
});
