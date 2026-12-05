"use client";

import { DependencyList, EffectCallback, useEffect, useRef } from "react";

/**
 * `useEffect()` but unlike `useEffect()` which runs on first render, this hook
 * will only run after the first render. The mount is skipped under StrictMode
 * too, where React runs mount effects twice.
 *
 * @param callback - the callback effect
 * @param dependencies - the callbacks dependency array
 */
export default function useUpdateEffect(
  callback: EffectCallback,
  dependencies?: DependencyList
) {
  /** Identifies this render's effect. */
  const render = {};
  /** The render whose effect ran last; `null` before the first run. */
  const lastRunRef = useRef<object>(null);

  useEffect(() => {
    /** The render whose effect ran before this one. */
    const lastRun = lastRunRef.current;
    lastRunRef.current = render;
    // StrictMode replays the mount effect of the same render; skip that too.
    if (lastRun === null || lastRun === render) return;
    return callback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
