import CheckBoxIcon from "@mui/icons-material/CheckBox";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormCheckboxIllustration from "./illustration";

export const formCheckboxNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/fields/FormCheckbox",
  title: "Form Checkbox",
  description:
    "A Checkbox bound to a boolean react-hook-form field, with a helper text.",
  icon: <CheckBoxIcon />,
  illustration: FormCheckboxIllustration,
};
