import ChecklistIcon from "@mui/icons-material/Checklist";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormEnumCheckboxGroupIllustration from "./illustration";

export const formEnumCheckboxGroupNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/enum-fields/FormEnumCheckboxGroup",
  title: "Form Enum Checkbox Group",
  description:
    "Checkboxes for an enum's labels, bound to a react-hook-form field holding the checked values.",
  icon: <ChecklistIcon />,
  illustration: FormEnumCheckboxGroupIllustration,
};
