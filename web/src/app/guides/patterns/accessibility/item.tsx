import AccessibilityNewIcon from "@mui/icons-material/AccessibilityNew";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import AccessibilityIllustration from "./illustration";

export const patternsAccessibilityNavItem: NavigationItemExt<Route> = {
  href: "/guides/patterns/accessibility",
  title: "Accessibility",
  description:
    "The basics of building apps everyone can use, and what MUI and Forest UI do for you.",
  icon: <AccessibilityNewIcon />,
  illustration: AccessibilityIllustration,
};
