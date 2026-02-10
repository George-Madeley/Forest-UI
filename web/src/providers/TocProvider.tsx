"use client";

import { PropsWithChildren, RefObject, useCallback, useState } from "react";

import { Heading } from "~/contexts/tocContext";

import tocContext from "../contexts/tocContext";

interface TocProviderProps extends PropsWithChildren {
  rootRef?: RefObject<HTMLDivElement | null>;
}

export default function TocProvider({ rootRef, children }: TocProviderProps) {
  const [headings, setHeadings] = useState<Required<Heading>[]>([]);

  const [visible, setVisible] = useState<IntersectionObserverEntry[]>([]);

  const registerHeading = useCallback((heading: Required<Heading>) => {
    setHeadings((prev) => {
      if (prev.some((h) => h.id === heading.id)) return prev;
      return [...prev, heading];
    });
  }, []);

  return (
    <tocContext.Provider
      value={{ headings, registerHeading, visible, setVisible, rootRef }}
    >
      {children}
    </tocContext.Provider>
  );
}
