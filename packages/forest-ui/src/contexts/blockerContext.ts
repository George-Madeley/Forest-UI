"use client";

import { createContext } from "react";
import { BlockerFunction, Location } from "react-router";

/**
 * A single blocker registration item.
 */
export interface BlockerItem {
  /**
   * Predicate used by React Router's blocker pipeline.
   * Return `true` to block a navigation attempt.
   */
  condition: BlockerFunction;

  /**
   * Called after navigation is blocked.
   * Return:
   * - `"reset"` to cancel navigation and stay on current page
   * - `"proceed"` to allow navigation to continue
   */
  onBlock: (location: Location<unknown>) => Promise<"reset" | "proceed">;
}

/**
 * Context contract exposed by {@link blockerContext}.
 */
interface BlockerContext {
  /**
   * Register a blocker under a unique tag.
   * Throws if the tag already exists.
   */
  add: (tag: string, item: BlockerItem) => void;

  /**
   * Unregister a blocker by tag.
   */
  remove: (tag: string) => void;
}

/**
 * React context used by `BlockerProvider` and `useBlocker`.
 * `null` means no provider is present in the component tree.
 */
const blockerContext = createContext<BlockerContext | null>(null);

export default blockerContext;
