import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import VisuallyHiddenIllustration from "./illustration";

export const visuallyHiddenNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/styles/visuallyHidden",
  title: "Visually hidden",
  description: "Hides content from sight but not from screen readers",
  icon: <VisibilityOffIcon />,
  illustration: VisuallyHiddenIllustration,
};
