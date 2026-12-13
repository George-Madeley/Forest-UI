import ArrowDropDownCircleIcon from "@mui/icons-material/ArrowDropDownCircle";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormSelectIllustration from "./illustration";

export const formSelectNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/fields/FormSelect",
  title: "Form Select",
  description:
    "A select bound to a react-hook-form field, with its options from a labels collection.",
  icon: <ArrowDropDownCircleIcon />,
  illustration: FormSelectIllustration,
};
