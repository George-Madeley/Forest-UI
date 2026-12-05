import type { Route } from "next";
import { ReactNode } from "react";

import GeoMapIcon from "~/components/icons/GeoMapIcon";
import UiIcon from "~/components/icons/UiIcon";

/**
 * Libraries with their own docs dashboard.
 */
export type DocsLibraryId = "ui" | "geomap";

/**
 * A library listed in the docs library switcher.
 */
export interface DocsLibrary {
  id: DocsLibraryId;
  title: string;
  /**
   * One short sentence describing the library.
   */
  description: string;
  icon: ReactNode;
  /**
   * Landing page of the library's docs.
   */
  href: Route;
}

/**
 * Every library with docs, in switcher order.
 */
export const docsLibraries: DocsLibrary[] = [
  {
    id: "ui",
    title: "Forest UI",
    description: "React components, hooks, and utilities built on MUI.",
    icon: <UiIcon />,
    href: "/docs/forest-ui",
  },
  {
    id: "geomap",
    title: "Forest GeoMap",
    description: "Interactive Leaflet maps themed with MUI.",
    icon: <GeoMapIcon />,
    href: "/docs/forest-geomap",
  },
];
