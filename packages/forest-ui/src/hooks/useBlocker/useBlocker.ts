"use client";

import { useCallback, useContext, useEffect } from "react";

import blockerContext, { BlockerItem } from "../../contexts/blockerContext";

/**
 * Registers a navigation blocker in the nearest `BlockedProvider`.
 *
 * @param tag - Unique identifier for this blocker registration.
 * @param condition - Predicate that decides whether to block navigation.
 * @param onBlock - Async callback run after navigation is blocked.
 * @returns `unsubscribe` function to manually remove this blocker.
 */
export default function useBlocker(
  tag: string,
  condition: BlockerItem["condition"],
  onBlock: BlockerItem["onBlock"]
) {
  /**
   * Context API from `BlockedProvider`.
   */
  const context = useContext(blockerContext);
  if (!context) {
    throw new Error("useBlocker() must be used within <BlockerProvider>.");
  }

  /**
   * Registers blocker
   */
  useEffect(() => {
    context.add(tag, { condition, onBlock });
    return () => context.remove(tag);
  }, [context, tag, condition, onBlock]);

  /**
   * Manually unregister this blocker.
   */
  const unsubscribe = useCallback(() => context.remove(tag), [context, tag]);

  return unsubscribe;
}
