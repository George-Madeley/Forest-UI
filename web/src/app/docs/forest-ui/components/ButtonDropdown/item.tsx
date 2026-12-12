import ArrowDropDownCircleIcon from "@mui/icons-material/ArrowDropDownCircle";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ButtonDropdownIllustration from "./illustration";

export const buttonDropdownNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/ButtonDropdown",
  title: "Button Dropdown",
  description:
    "ButtonDropdown is a button with a menu of actions. The button runs the action chosen last, and shows its icon.",
  icon: <ArrowDropDownCircleIcon />,
  illustration: ButtonDropdownIllustration,
};
