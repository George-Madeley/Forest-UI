"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * How long "copied" stays true after a copy, in milliseconds.
 */
const COPIED_FOR = 1500;

/**
 * Nothing to subscribe to: whether the page may copy doesn't change.
 *
 * @returns A no-op unsubscribe.
 */
function subscribeToNothing(): () => void {
  return () => {};
}

/**
 * Copies text to the clipboard. The clipboard API only works in a secure
 * context (HTTPS or localhost), which the server can't know, so `canCopy` is
 * false until hydration and wherever copying isn't allowed.
 *
 * @returns Whether copying is possible, whether something was just copied,
 *   and the function that copies.
 */
export default function useClipboard() {
  const [copied, setCopied] = useState(false);
  const canCopy = useSyncExternalStore(
    subscribeToNothing,
    () => window.isSecureContext && !!navigator.clipboard,
    () => false
  );

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), COPIED_FOR);
    return () => clearTimeout(timeout);
  }, [copied]);

  /**
   * Copies the text and marks it copied.
   *
   * @param text - The text to copy.
   */
  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
  };

  return { canCopy, copied, copy };
}
