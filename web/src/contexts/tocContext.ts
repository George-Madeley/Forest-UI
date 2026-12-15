"use client";

import { createContext, ReactNode } from "react";

export interface Heading {
  id: string;
  title: ReactNode;
  level?: number;
}

interface TocContext {
  /** The page's headings, in document order. */
  headings: Required<Heading>[];
  /** The heading of the section being read. */
  activeId?: string;
  /** False until the headings rendered with the page have registered. */
  ready: boolean;
  /**
   * Scrolls to a heading and puts its id in the URL.
   *
   * @param id - The heading's id.
   */
  scrollToHeading: (id: string) => void;
}

/**
 * Lets a heading join the table of contents. Kept apart from the state so
 * headings don't re-render as the reader scrolls.
 */
type TocRegistryContext = (
  heading: Required<Heading>,
  element: HTMLElement
) => () => void;

const tocContext = createContext<TocContext | undefined>(undefined);

export const tocRegistryContext = createContext<TocRegistryContext | undefined>(
  undefined
);

export default tocContext;
