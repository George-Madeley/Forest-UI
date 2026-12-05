"use client";

import { useCallback, useContext, useEffect, useRef } from "react";

import blockerContext, { BlockerItem } from "../../contexts/blockerContext";

/**
 * Registers a navigation blocker in the nearest `BlockedProvider`.
 *
 * The blocker is registered once per `tag`, and always calls the latest
 * `condition` and `onBlock`, so inline functions are fine and don't undo
 * `unsubscribe` when the component re-renders.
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

  /** The registered item, whose handlers are kept up to date. */
  const itemRef = useRef<BlockerItem>({ condition, onBlock });

  useEffect(() => {
    itemRef.current.condition = condition;
    itemRef.current.onBlock = onBlock;
  });

  /**
   * Registers blocker
   */
  useEffect(() => {
    context.add(tag, itemRef.current);
    return () => context.remove(tag);
  }, [context, tag]);

  /**
   * Manually unregister this blocker.
   */
  const unsubscribe = useCallback(() => context.remove(tag), [context, tag]);

  return unsubscribe;
}
