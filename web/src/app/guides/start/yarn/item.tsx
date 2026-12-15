import Inventory2Icon from "@mui/icons-material/Inventory2";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import YarnIllustration from "./illustration";

export const startYarnNavItem: NavigationItemExt<Route> = {
  href: "/guides/start/yarn",
  title: "Set up Yarn 4",
  description:
    "Install Yarn with Corepack, and configure workspaces, the node-modules linker and catalogs.",
  icon: <Inventory2Icon />,
  illustration: YarnIllustration,
};
