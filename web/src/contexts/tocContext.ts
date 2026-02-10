"use client";

import {
  createContext,
  Dispatch,
  ReactNode,
  RefObject,
  SetStateAction,
} from "react";

export interface Heading {
  id: string;
  title: ReactNode;
  level?: number;
}

interface TocContext {
  headings: Required<Heading>[];
  registerHeading: (heading: Required<Heading>) => void;
  rootRef?: RefObject<HTMLDivElement | null>;
  visible: IntersectionObserverEntry[];
  setVisible: Dispatch<SetStateAction<IntersectionObserverEntry[]>>;
}

const tocContext = createContext<TocContext | undefined>(undefined);

export default tocContext;
