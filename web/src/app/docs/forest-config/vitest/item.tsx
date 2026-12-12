import ScienceIcon from "@mui/icons-material/Science";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import VitestIllustration from "./illustration";

export const configVitestNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-config/vitest",
  title: "Vitest",
  description:
    "The shared Vitest config and setup file for testing with @forest/ui.",
  icon: <ScienceIcon />,
  illustration: VitestIllustration,
};
