"use client";

import { createContext, ReactNode } from "react";

export interface Heading {
  id: string;
  title: ReactNode;
  level?: number;
}

interface TocContext {
  headings: Required<Heading>[];
  registerHeading: (heading: Required<Heading>) => void;
}

const tocContext = createContext<TocContext | undefined>(undefined);

export default tocContext;
