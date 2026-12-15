import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormEnumRadioGroupIllustration from "./illustration";

export const formEnumRadioGroupNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/enum-fields/FormEnumRadioGroup",
  title: "Form Enum Radio Group",
  description:
    "Radios for an enum's labels, bound to a react-hook-form field holding the enum's value.",
  icon: <RadioButtonCheckedIcon />,
  illustration: FormEnumRadioGroupIllustration,
};
