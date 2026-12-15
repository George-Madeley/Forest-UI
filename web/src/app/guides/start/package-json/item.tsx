import DataObjectIcon from "@mui/icons-material/DataObject";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import PackageJsonIllustration from "./illustration";

export const startPackageJsonNavItem: NavigationItemExt<Route> = {
  href: "/guides/start/package-json",
  title: "The package.json file",
  description:
    "What each field of package.json does: scripts, the kinds of dependency, and the fields every Forest UI app sets.",
  icon: <DataObjectIcon />,
  illustration: PackageJsonIllustration,
};
