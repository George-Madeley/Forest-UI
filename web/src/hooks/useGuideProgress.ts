"use client";

import useLocalStorage from "@forest/ui/hooks/useLocalStorage";
import { useCallback } from "react";

/** Storage key of the routes of the guides the reader has finished. */
const STORAGE_KEY = "forest-docs-guides-completed";

/**
 * The guides the reader has marked as finished, kept in this browser.
 *
 * @returns The finished guides' routes, and a toggle for one route.
 */
export default function useGuideProgress() {
  const [stored, setCompleted] = useLocalStorage<string[]>(STORAGE_KEY, []);
  /** The finished routes; storage edited into anything else counts as none. */
  const completed = Array.isArray(stored) ? stored : [];

  const toggle = useCallback(
    (href: string) =>
      setCompleted((prev) => {
        /** The finished routes before the toggle. */
        const routes = Array.isArray(prev) ? prev : [];
        return routes.includes(href)
          ? routes.filter((item) => item !== href)
          : [...routes, href];
      }),
    [setCompleted]
  );

  return { completed, toggle };
}
