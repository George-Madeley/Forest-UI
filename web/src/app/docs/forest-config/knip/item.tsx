import ContentCutIcon from "@mui/icons-material/ContentCut";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import KnipIllustration from "./illustration";

export const configKnipNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-config/knip",
  title: "Knip",
  description: "Find unused files, exports and dependencies.",
  icon: <ContentCutIcon />,
  illustration: KnipIllustration,
};
