"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

/**
 * Options of {@link useClipboard}.
 */
export interface UseClipboardOptions {
  /**
   * How long `copied` stays true after a copy, in milliseconds.
   * @default 1500
   */
  timeout?: number;
}

/**
 * What {@link useClipboard} returns.
 */
export interface UseClipboardResult {
  /**
   * Whether the page can write to the clipboard. False on the server and
   * during hydration, so hide copy buttons while it's false. Outside a secure
   * context (plain HTTP), it's true when the browser still supports
   * `document.execCommand("copy")`.
   */
  canCopy: boolean;
  /**
   * True for `timeout` milliseconds after a successful copy, e.g. to show a
   * check mark.
   */
  copied: boolean;
  /**
   * Writes the text to the clipboard, then sets `copied`. Uses the Clipboard
   * API in a secure context, else `document.execCommand("copy")`, which only
   * works in response to a user action such as a click. Rejects, leaving
   * `copied` unchanged, when the browser refuses.
   *
   * @param text - The text to copy.
   */
  copy: (text: string) => Promise<void>;
}

/**
 * Whether copying is allowed doesn't change, so there's nothing to subscribe
 * to.
 *
 * @returns A no-op unsubscribe.
 */
function subscribe(): () => void {
  return () => {};
}

/**
 * Whether the asynchronous Clipboard API is available.
 *
 * @returns True in a secure context with `navigator.clipboard`.
 */
function hasClipboardApi(): boolean {
  return window.isSecureContext && !!navigator.clipboard;
}

/**
 * Client snapshot: whether the page can copy by either means.
 *
 * @returns True with the Clipboard API or `document.execCommand`.
 */
function getSnapshot(): boolean {
  return hasClipboardApi() || typeof document.execCommand === "function";
}

/**
 * Copies through a temporary textarea and `document.execCommand("copy")`,
 * for pages served over plain HTTP.
 *
 * @param text - The text to copy.
 * @throws When the browser refuses the copy.
 */
function copyWithExecCommand(text: string): void {
  /** The element focused before the copy, to give focus back to. */
  const active =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  /** Holds the text so it can be selected. */
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.readOnly = true;
  textarea.setAttribute("aria-hidden", "true");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  // Next to the focused element, so a modal's focus trap doesn't pull focus
  // back before the copy.
  (active && active !== document.body
    ? (active.parentElement ?? document.body)
    : document.body
  ).appendChild(textarea);
  textarea.focus({ preventScroll: true });
  textarea.select();
  // Older iOS Safari only selects a read-only field's text this way.
  textarea.setSelectionRange(0, text.length);
  try {
    if (!document.execCommand("copy")) throw new Error("Copy failed");
  } finally {
    textarea.remove();
    active?.focus({ preventScroll: true });
  }
}

/**
 * Server snapshot, also used during hydration so the first client render
 * matches the server's.
 *
 * @returns Always false.
 */
function getServerSnapshot(): boolean {
  return false;
}

/**
 * Copies text to the clipboard, and says whether it can and whether it just
 * did. Safe to use in server-rendered apps.
 *
 * @param options - See {@link UseClipboardOptions}.
 * @param options.timeout - How long `copied` stays true, in milliseconds.
 * @returns See {@link UseClipboardResult}.
 *
 * @example
 * ```tsx
 * const { canCopy, copied, copy } = useClipboard();
 *
 * return canCopy ? (
 *   <Button onClick={() => copy(code)}>{copied ? "Copied" : "Copy"}</Button>
 * ) : null;
 * ```
 */
export default function useClipboard({
  timeout = 1500,
}: UseClipboardOptions = {}): UseClipboardResult {
  /** Whether something was copied less than `timeout` ago. */
  const [copied, setCopied] = useState(false);
  /** Whether the page may write to the clipboard. */
  const canCopy = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    if (!copied) return;
    /** Clears `copied` once the timeout passes. */
    const timer = setTimeout(() => setCopied(false), timeout);
    return () => clearTimeout(timer);
  }, [copied, timeout]);

  /** Copies the text and marks it copied. */
  const copy = useCallback(async (text: string) => {
    if (hasClipboardApi()) await navigator.clipboard.writeText(text);
    else copyWithExecCommand(text);
    setCopied(true);
  }, []);

  return { canCopy, copied, copy };
}
