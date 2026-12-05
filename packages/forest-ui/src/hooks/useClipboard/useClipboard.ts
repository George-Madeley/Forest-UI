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
   * Whether the page may write to the clipboard. False on the server, during
   * hydration, and outside a secure context (HTTPS or localhost), so hide copy
   * buttons while it's false.
   */
  canCopy: boolean;
  /**
   * True for `timeout` milliseconds after a successful copy, e.g. to show a
   * check mark.
   */
  copied: boolean;
  /**
   * Writes the text to the clipboard, then sets `copied`. Rejects, leaving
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
 * Client snapshot: whether the clipboard API is available.
 *
 * @returns True in a secure context with `navigator.clipboard`.
 */
function getSnapshot(): boolean {
  return window.isSecureContext && !!navigator.clipboard;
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
    await navigator.clipboard.writeText(text);
    setCopied(true);
  }, []);

  return { canCopy, copied, copy };
}
