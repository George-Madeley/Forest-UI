import BorderLeftIcon from "@mui/icons-material/BorderLeft";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import GutterIllustration from "./illustration";

export const formGutterNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/gutter",
  title: "Form Gutter",
  description:
    "A bar beside a field, as tall as it, that marks a changed value or an error in the severity's colour.",
  icon: <BorderLeftIcon />,
  illustration: GutterIllustration,
};
