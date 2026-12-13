import TextFieldsIcon from "@mui/icons-material/TextFields";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormTextFieldIllustration from "./illustration";

export const formTextFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/fields/FormTextField",
  title: "Form Text Field",
  description: "A TextField bound to a react-hook-form field.",
  icon: <TextFieldsIcon />,
  illustration: FormTextFieldIllustration,
};
