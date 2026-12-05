import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { act, renderHook } from "../../../tests/utils/render";
import useClipboard from "./useClipboard";

/** The stubbed `navigator.clipboard.writeText`. */
let writeText = vi.fn<(text: string) => Promise<void>>();

/**
 * Sets whether the page is a secure context and has the clipboard API.
 *
 * @param secure - The value of `window.isSecureContext`.
 * @param clipboard - Whether `navigator.clipboard` exists.
 */
const stubClipboard = (secure: boolean, clipboard = true) => {
  Object.defineProperty(window, "isSecureContext", {
    configurable: true,
    value: secure,
  });
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: clipboard ? { writeText } : undefined,
  });
};

/**
 * Shows whether the hook can copy.
 *
 * @returns `yes` or `no`.
 */
function Probe() {
  return useClipboard().canCopy ? "yes" : "no";
}

describe("useClipboard", () => {
  beforeEach(() => {
    writeText = vi.fn<(text: string) => Promise<void>>(() =>
      Promise.resolve()
    );
    stubClipboard(true);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("can copy in a secure context with the clipboard API", () => {
    expect(renderHook(() => useClipboard()).result.current.canCopy).toBe(true);
  });

  it.each([
    ["outside a secure context", false, true],
    ["without the clipboard API", true, false],
  ])("can't copy %s", (_, secure, clipboard) => {
    stubClipboard(secure, clipboard);

    expect(renderHook(() => useClipboard()).result.current.canCopy).toBe(
      false
    );
  });

  it("can't copy on the server", () => {
    expect(renderToString(<Probe />)).toBe("no");
  });

  it("writes the text and marks it copied", async () => {
    /** The rendered hook. */
    const { result } = renderHook(() => useClipboard());

    await act(() => result.current.copy("hello"));

    expect(writeText).toHaveBeenCalledWith("hello");
    expect(result.current.copied).toBe(true);
  });

  it("clears copied after the timeout", async () => {
    vi.useFakeTimers();
    /** The rendered hook. */
    const { result } = renderHook(() => useClipboard({ timeout: 500 }));

    await act(() => result.current.copy("hello"));
    act(() => vi.advanceTimersByTime(499));
    expect(result.current.copied).toBe(true);

    act(() => vi.advanceTimersByTime(1));
    expect(result.current.copied).toBe(false);
  });

  it("rejects and stays uncopied when the browser refuses", async () => {
    writeText.mockRejectedValue(new Error("Denied"));
    /** The rendered hook. */
    const { result } = renderHook(() => useClipboard());

    await act(() =>
      expect(result.current.copy("hello")).rejects.toThrow("Denied")
    );

    expect(result.current.copied).toBe(false);
  });

  it("keeps copy's identity across renders", () => {
    /** The rendered hook. */
    const { result, rerender } = renderHook(() => useClipboard());
    /** `copy` from the first render. */
    const first = result.current.copy;

    rerender();

    expect(result.current.copy).toBe(first);
  });
});
