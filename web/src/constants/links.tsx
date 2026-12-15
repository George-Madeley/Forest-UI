import BugReportIcon from "@mui/icons-material/BugReport";
import CallMergeIcon from "@mui/icons-material/CallMerge";
import CodeIcon from "@mui/icons-material/Code";
import ExtensionIcon from "@mui/icons-material/Extension";
import HistoryIcon from "@mui/icons-material/History";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import SchemaIcon from "@mui/icons-material/Schema";
import SchoolIcon from "@mui/icons-material/School";
import type { Route } from "next";
import { ReactNode } from "react";

import ConfigIcon from "~/components/icons/ConfigIcon";
import FormIcon from "~/components/icons/FormIcon";
import GeoMapIcon from "~/components/icons/GeoMapIcon";
import UiIcon from "~/components/icons/UiIcon";

/* --------------------------------- general -------------------------------- */

/**
 * Link to the GitHub repo
 */
export const GITHUB_LINK = "https://github.com/George-Madeley/Forest-UI";

/**
 * Link to the author's portfolio
 */
export const PORTFOLIO_LINK = "https://www.george-madeley-portfolio.co.uk/";

/* ------------------------------- forest-ui -------------------------------- */

/**
 * Link to Forest-UI repo issues page
 */
export const FOREST_UI_REPO_ISSUES_LINK = `${GITHUB_LINK}/issues`;

/* ---------------------------------- docs ---------------------------------- */

/**
 * Libraries with their own docs dashboard.
 */
export type DocsLibraryId = "ui" | "geomap" | "form" | "config";

/**
 * A library listed in the docs library switcher.
 */
export interface DocsLink {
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
export const docsLinks: DocsLink[] = [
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
  {
    id: "form",
    title: "Forest Form",
    description: "react-hook-form fields with labels, help and severity.",
    icon: <FormIcon />,
    href: "/docs/forest-form",
  },
  {
    id: "config",
    title: "Forest Config",
    description: "Shared lint, format, build and test presets.",
    icon: <ConfigIcon />,
    href: "/docs/forest-config",
  },
];

/* --------------------------------- project -------------------------------- */

/**
 * A link in the navbar's Project menu.
 */
export interface ProjectLink {
  title: string;
  /**
   * One short sentence describing where it goes.
   */
  description: string;
  icon: ReactNode;
  /**
   * A page of the site, or an external URL, opened in a new tab.
   */
  href: Route | `https://${string}`;
}

/**
 * Every link in the navbar's Project menu, in menu order.
 */
export const projectLinks: ProjectLink[] = [
  {
    title: "Source code",
    description: "The repository on GitHub.",
    icon: <CodeIcon />,
    href: GITHUB_LINK,
  },
  {
    title: "Issues",
    description: "Report a bug or ask for a feature.",
    icon: <BugReportIcon />,
    href: FOREST_UI_REPO_ISSUES_LINK,
  },
  {
    title: "Contributing",
    description: "How to work on the libraries and this site.",
    icon: <CallMergeIcon />,
    href: "/contributing",
  },
  {
    title: "Changelog",
    description: "What changed in each release.",
    icon: <HistoryIcon />,
    href: "/changelog",
  },
];

/* --------------------------------- guides --------------------------------- */

/**
 * Tracks of the web development guides.
 */
export type GuideTrackId = "learn" | "libraries" | "start" | "patterns";

/**
 * A track of the web development guides, listed in the navbar's Guides menu.
 */
export interface GuideTrack {
  id: GuideTrackId;
  title: string;
  /**
   * One short sentence describing the track.
   */
  description: string;
  icon: ReactNode;
  /**
   * The track's overview page.
   */
  href: Route;
  /**
   * Whether its articles are steps to read in order, with progress kept.
   */
  ordered?: boolean;
}

/**
 * Every guide track, in menu order.
 */
export const guideTracks: GuideTrack[] = [
  {
    id: "learn",
    title: "Learn",
    description: "Where to learn web development, from the basics up.",
    icon: <SchoolIcon fontSize="small" />,
    href: "/guides/learn",
  },
  {
    id: "start",
    title: "Start a project",
    description: "Set up a new Forest UI frontend, step by step.",
    icon: <RocketLaunchIcon fontSize="small" />,
    href: "/guides/start",
    ordered: true,
  },
  {
    id: "libraries",
    title: "Libraries",
    description: "The libraries Forest UI apps use, and why they were chosen.",
    icon: <ExtensionIcon fontSize="small" />,
    href: "/guides/libraries",
  },
  {
    id: "patterns",
    title: "Patterns",
    description: "How Forest UI apps structure components, state and code.",
    icon: <SchemaIcon fontSize="small" />,
    href: "/guides/patterns",
  },
];
