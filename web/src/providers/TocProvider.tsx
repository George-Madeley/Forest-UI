"use client";

import {
  PropsWithChildren,
  RefObject,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";

import tocContext, { Heading } from "~/contexts/tocContext";

interface TocProviderProps extends PropsWithChildren {
  rootRef?: RefObject<HTMLDivElement | null>;
}

export default function TocProvider({ rootRef, children }: TocProviderProps) {
  const [headings, setHeadings] = useState<Required<Heading>[]>([]);

  const [visible, setVisible] = useState<IntersectionObserverEntry[]>([]);

  // Headings register on every render; setting state for one already known
  // would still count as an update, and React stops them as an endless loop.
  const registered = useRef(new Set<string>());
  const registerHeading = useCallback((heading: Required<Heading>) => {
    if (registered.current.has(heading.id)) return;
    registered.current.add(heading.id);
    setHeadings((prev) => [...prev, heading]);
  }, []);

  const value = useMemo(
    () => ({ headings, registerHeading, visible, setVisible, rootRef }),
    [headings, registerHeading, visible, rootRef]
  );

  return <tocContext.Provider value={value}>{children}</tocContext.Provider>;
}
