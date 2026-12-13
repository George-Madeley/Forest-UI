import ExtensionIcon from "@mui/icons-material/Extension";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import CustomInputsIllustration from "./illustration";

export const formCustomInputsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/custom-inputs",
  title: "Custom Inputs",
  description:
    "Bind your own or a third-party input with the same label, help, ids, errors and theming as the Form* fields.",
  icon: <ExtensionIcon />,
  illustration: CustomInputsIllustration,
};
