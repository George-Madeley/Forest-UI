import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import type { Route } from "next";

import FormRadioGroupIllustration from "~/app/docs/forest-form/fields/FormRadioGroup/illustration";
import { NavigationItemExt } from "~/types/global";

export const formEnumRadioGroupNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/enum-fields/FormEnumRadioGroup",
  title: "Form Enum Radio Group",
  description:
    "Radios for an enum's labels, bound to a react-hook-form field holding the enum's value.",
  icon: <RadioButtonCheckedIcon />,
  illustration: FormRadioGroupIllustration,
};
