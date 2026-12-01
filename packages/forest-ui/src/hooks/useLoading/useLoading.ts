"use client";

import { useState } from "react";

/**
 * Sets a loading state around a given callback
 * @param fn - The callback to set the loading state around
 * @returns A tuple where the first element is the loading state and the second
 * is the callback function
 */
export default function useLoading(fn: () => Promise<void>) {
  /** Whether `fn` is currently running. */
  const [loading, setLoading] = useState<boolean>(false);

  /**
   * Runs `fn` with `loading` set to `true`, resetting it even if `fn` rejects.
   */
  const handler = async () => {
    try {
      setLoading(true);
      await fn();
    } finally {
      setLoading(false);
    }
  };

  return [loading, handler] as const;
}
