import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormToggleButtonGroupIllustration from "./illustration";

export const formToggleButtonGroupNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/fields/FormToggleButtonGroup",
  title: "Form Toggle Button Group",
  description:
    "MUI's ToggleButtonGroup bound to react-hook-form, with a button for each option.",
  icon: <ViewColumnIcon />,
  illustration: FormToggleButtonGroupIllustration,
};
