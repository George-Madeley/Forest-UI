import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormRadioGroupIllustration from "./illustration";

export const formRadioGroupNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/fields/FormRadioGroup",
  title: "Form Radio Group",
  description:
    "MUI's RadioGroup bound to react-hook-form, with a radio for each option.",
  icon: <RadioButtonCheckedIcon />,
  illustration: FormRadioGroupIllustration,
};
