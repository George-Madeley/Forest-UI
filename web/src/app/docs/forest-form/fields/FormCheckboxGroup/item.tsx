import ChecklistIcon from "@mui/icons-material/Checklist";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormCheckboxGroupIllustration from "./illustration";

export const formCheckboxGroupNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/fields/FormCheckboxGroup",
  title: "Form Checkbox Group",
  description:
    "Checkboxes for a list of options, bound to a react-hook-form field holding the checked values.",
  icon: <ChecklistIcon />,
  illustration: FormCheckboxGroupIllustration,
};
