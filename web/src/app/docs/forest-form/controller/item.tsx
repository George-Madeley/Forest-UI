import LinkIcon from "@mui/icons-material/Link";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ControllerIllustration from "./illustration";

export const formControllerNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/controller",
  title: "Form Controller",
  description:
    "Binds any input to react-hook-form, with its label, help, ids and state passed down once.",
  icon: <LinkIcon />,
  illustration: ControllerIllustration,
};
