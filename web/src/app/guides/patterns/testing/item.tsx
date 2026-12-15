import ScienceIcon from "@mui/icons-material/Science";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import TestingIllustration from "./illustration";

export const patternsTestingNavItem: NavigationItemExt<Route> = {
  href: "/guides/patterns/testing",
  title: "Testing",
  description: "Test components with Vitest, Testing Library and axe.",
  icon: <ScienceIcon />,
  illustration: TestingIllustration,
};
