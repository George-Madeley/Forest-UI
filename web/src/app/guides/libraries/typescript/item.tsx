import DataObjectIcon from "@mui/icons-material/DataObject";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesTypeScriptIllustration from "./illustration";

export const librariesTypeScriptNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/typescript",
  title: "TypeScript",
  description:
    "Why every Forest UI app is written in TypeScript rather than plain JavaScript.",
  icon: <DataObjectIcon />,
  illustration: LibrariesTypeScriptIllustration,
};
