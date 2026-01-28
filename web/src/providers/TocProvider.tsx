"use client";

import { PropsWithChildren, useCallback, useState } from "react";

import { Heading } from "~/contexts/tocContext";

import tocContext from "../contexts/tocContext";

export default function TocProvider(props: PropsWithChildren) {
  const [headings, setHeadings] = useState<Required<Heading>[]>([]);

  const registerHeading = useCallback((heading: Required<Heading>) => {
    setHeadings((prev) => {
      if (prev.some((h) => h.id === heading.id)) return prev;
      return [...prev, heading];
    });
  }, []);

  return (
    <tocContext.Provider value={{ headings, registerHeading }}>
      {props.children}
    </tocContext.Provider>
  );
}
