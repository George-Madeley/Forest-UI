import ToggleOnIcon from "@mui/icons-material/ToggleOn";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormSwitchIllustration from "./illustration";

export const formSwitchNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/fields/FormSwitch",
  title: "Form Switch",
  description:
    "A Switch bound to a boolean react-hook-form field, with a helper text.",
  icon: <ToggleOnIcon />,
  illustration: FormSwitchIllustration,
};
