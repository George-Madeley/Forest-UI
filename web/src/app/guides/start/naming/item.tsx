import TextFieldsIcon from "@mui/icons-material/TextFields";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import NamingIllustration from "./illustration";

export const startNamingNavItem: NavigationItemExt<Route> = {
  href: "/guides/start/naming",
  title: "Name things",
  description:
    "How Forest UI apps name files, folders, components, types and constants.",
  icon: <TextFieldsIcon />,
  illustration: NamingIllustration,
};
