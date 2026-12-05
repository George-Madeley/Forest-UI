import AppBlockingIcon from "@mui/icons-material/AppBlocking";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import BlockerIllustration from "./illustration";

export const blockerNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/blocker",
  title: "Blocker",
  description: "Multi-use navigational blocker",
  icon: <AppBlockingIcon />,
  illustration: BlockerIllustration,
};
