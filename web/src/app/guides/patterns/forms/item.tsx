import DynamicFormIcon from "@mui/icons-material/DynamicForm";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormsIllustration from "./illustration";

export const patternsFormsNavItem: NavigationItemExt<Route> = {
  href: "/guides/patterns/forms",
  title: "Forms",
  description:
    "Build validated forms with react-hook-form, Zod and Forest Form.",
  icon: <DynamicFormIcon />,
  illustration: FormsIllustration,
};
