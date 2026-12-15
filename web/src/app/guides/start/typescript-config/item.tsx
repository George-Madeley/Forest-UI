import TuneIcon from "@mui/icons-material/Tune";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import TypeScriptConfigIllustration from "./illustration";

export const startTypeScriptConfigNavItem: NavigationItemExt<Route> = {
  href: "/guides/start/typescript-config",
  title: "Configure TypeScript",
  description:
    "Split the config into one for the browser, one for Node, and a root file that links them.",
  icon: <TuneIcon />,
  illustration: TypeScriptConfigIllustration,
};
