"use client";

import { DependencyList, EffectCallback, useEffect, useRef } from "react";

/**
 * `useEffect()` but unlike `useEffect()` which runs on first render, this hook
 * will only run after the first render.
 *
 * @param callback - the callback effect
 * @param dependencies - the callbacks dependency array
 */
export default function useUpdateEffect(
  callback: EffectCallback,
  dependencies?: DependencyList
) {
  /** `true` until the first effect run, which is skipped. */
  const firstRenderRef = useRef(true);

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }
    return callback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
