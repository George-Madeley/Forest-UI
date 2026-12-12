import StyleIcon from "@mui/icons-material/Style";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ClassesIllustration from "./illustration";

export const classesNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/classes",
  title: "Classes",
  description: "Adds a component's classes prop to its utility classes.",
  icon: <StyleIcon />,
  illustration: ClassesIllustration,
};
