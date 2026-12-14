import { useState } from "react";

/**
 * Serialises a value for comparison: its JSON, with bigints as strings and
 * plain objects' keys sorted, so key order doesn't change the key.
 *
 * @param value - The value.
 * @returns The key.
 */
export function stableKey(value: unknown): string {
  return JSON.stringify(value, (_, item: unknown) => {
    if (typeof item === "bigint") return `${item}n`;
    if (
      item === null ||
      typeof item !== "object" ||
      Object.getPrototypeOf(item) !== Object.prototype
    ) {
      return item;
    }
    return Object.fromEntries(
      Object.entries(item).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    );
  });
}

/**
 * Keeps the first of a run of values with the same key, so a new object with
 * the same contents each render does not count as a change, e.g. in an effect's
 * dependencies.
 *
 * @param value - The value, possibly a new object each render.
 * @param getKey - Gives the key compared between renders.
 * @returns The value, the same object while its key is unchanged.
 */
export default function useStableValue<T>(
  value: T,
  getKey: (value: T) => string = stableKey
): T {
  /** The key of `value`. */
  const key = getKey(value);
  /** The value kept, with its key. */
  const [stable, setStable] = useState({ key, value });
  if (stable.key === key) return stable.value;
  setStable({ key, value });
  return value;
}
