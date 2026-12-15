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
  const [completed, setCompleted] = useLocalStorage<string[]>(STORAGE_KEY, []);

  const toggle = useCallback(
    (href: string) =>
      setCompleted((prev) =>
        prev.includes(href)
          ? prev.filter((item) => item !== href)
          : [...prev, href]
      ),
    [setCompleted]
  );

  return { completed, toggle };
}
