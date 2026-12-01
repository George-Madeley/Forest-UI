"use client";

import { RefObject, useEffect, useState } from "react";

/**
 * Allows a component to track the size of an element, passed as a reference
 *
 * The hook is used to observe the element's size passed by reference. First, it
 * creates a new instance of ResizeObserver, a built-in browser API that allows
 * tracking the size of an element. Then, it invokes the callback function
 * passed to it, which updates the size state with the contentRect property of
 * the entry passed to it
 *
 * @param ref - refers to the element you want to track its size
 * @returns an object containing the element's size. Initially undefined
 */
export default function useSize<T extends Element>(ref: RefObject<T | null>) {
  /**
   * State to store the referenced elements size
   */
  const [size, setSize] = useState<DOMRectReadOnly>();

  /**
   * Observes changes to the elements size and sets the state on resize
   */
  useEffect(() => {
    if (ref.current === null) return;
    /** Observer that stores the element's latest content rect. */
    const observer = new ResizeObserver(([entry]) =>
      setSize(entry.contentRect)
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return size;
}
