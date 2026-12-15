import Inventory2Icon from "@mui/icons-material/Inventory2";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesPackageManagersIllustration from "./illustration";

export const librariesPackageManagersNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/package-managers",
  title: "Package managers",
  description: "Yarn, npm, pnpm and Bun, and why Forest UI uses Yarn 4.",
  icon: <Inventory2Icon />,
  illustration: LibrariesPackageManagersIllustration,
};
