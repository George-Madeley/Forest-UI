import { PropsWithChildren, useCallback, useEffect, useRef } from "react";
import { useBlocker } from "react-router";

import blockerContext, { BlockerItem } from "../contexts/blockerContext";

/**
 * Provides a single, centralized React Router blocker instance
 * while allowing many child components to register their own
 * block conditions via context.
 */
export default function BlockerProvider({ children }: PropsWithChildren) {
  /**
   * Registry of active blockers keyed by unique tag.
   */
  const blockersRef = useRef(new Map<string, BlockerItem>());

  /**
   * Used to cache the blocker function to process.
   */
  const blockerHandlerRef = useRef<BlockerItem["onBlock"] | null>(null);

  /**
   * Used to ensure multiple block do not get processed at the same time.
   */
  const handlingRef = useRef(false);

  /**
   * Registers a blocker under a unique tag.
   * Throws if a duplicate tag is supplied.
   */
  const add = useCallback((tag: string, item: BlockerItem) => {
    if (blockersRef.current.has(tag)) {
      throw new Error(`A blocker with tag "${tag}" already exists.`);
    }
    blockersRef.current.set(tag, item);
  }, []);

  /**
   * Removes a blocker by tag. No-op if tag does not exist.
   */
  const remove = useCallback((tag: string) => {
    blockersRef.current.delete(tag);
  }, []);

  /**
   * Single React Router blocker predicate.
   * Iterates registered blockers in insertion order and blocks
   * on the first matching condition.
   */
  const blocker = useBlocker((args) => {
    console.log("Checkingh");
    blockerHandlerRef.current = null;
    for (const [tag, { condition, onBlock }] of blockersRef.current) {
      if (condition(args)) {
        console.log(tag);
        blockerHandlerRef.current = onBlock;
        return true;
      }
    }
    return false;
  });

  /**
   * Reacts to blocker state/reason changes and executes
   * blocked-navigation handling flow.
   */
  useEffect(() => {
    console.log("here");
    if (blocker.state !== "blocked") return;
    console.log("here 1");
    if (handlingRef.current) return;

    console.log("here 2");
    /** Handler of the blocker that matched, captured by the predicate above. */
    const onBlock = blockerHandlerRef.current;
    if (onBlock === null) {
      blocker.reset();
      return;
    }
    console.log("here 3");

    handlingRef.current = true;
    (async () => {
      try {
        /** Decision returned by the blocker's `onBlock` handler. */
        const res = await onBlock(blocker.location);
        if (res === "proceed") blocker.proceed();
        else blocker.reset();
      } finally {
        handlingRef.current = false;
        blockerHandlerRef.current = null;
      }
    })();
  }, [blocker]);

  return (
    <blockerContext.Provider value={{ add, remove }}>
      {children}
    </blockerContext.Provider>
  );
}
