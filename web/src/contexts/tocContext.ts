"use client";

import { TypographyProps } from "@mui/material/Typography";
import { createContext, ReactNode } from "react";

export interface Heading {
  id: string;
  title: ReactNode;
  level?: number;
  variant?: Extract<TypographyProps["variant"], "h5" | "h6">;
}

interface TocContext {
  headings: Required<Heading>[];
  registerHeading: (heading: Required<Heading>) => void;
}

const tocContext = createContext<TocContext | undefined>(undefined);

export default tocContext;
