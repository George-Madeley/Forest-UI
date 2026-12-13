import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import type { Route } from "next";

import FormToggleButtonGroupIllustration from "~/app/docs/forest-form/fields/FormToggleButtonGroup/illustration";
import { NavigationItemExt } from "~/types/global";

export const formEnumToggleButtonGroupNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/enum-fields/FormEnumToggleButtonGroup",
  title: "Form Enum Toggle Button Group",
  description:
    "Toggle buttons for an enum's labels, bound to a react-hook-form field holding the enum's value.",
  icon: <ViewColumnIcon />,
  illustration: FormToggleButtonGroupIllustration,
};
