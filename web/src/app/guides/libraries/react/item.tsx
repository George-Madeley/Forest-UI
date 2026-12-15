import CodeIcon from "@mui/icons-material/Code";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesReactIllustration from "./illustration";

export const librariesReactNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/react",
  title: "Why React",
  description:
    "Why Forest UI apps are built with React, and how it compares with Angular, Vue, Svelte and others.",
  icon: <CodeIcon />,
  illustration: LibrariesReactIllustration,
};
