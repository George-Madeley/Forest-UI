import WidgetsIcon from "@mui/icons-material/Widgets";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesOtherLibrariesIllustration from "./illustration";

export const librariesOtherLibrariesNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/other-libraries",
  title: "Other libraries",
  description:
    "Dates, sanitising, crypto, maps, icons and the libraries Forest UI replaces.",
  icon: <WidgetsIcon />,
  illustration: LibrariesOtherLibrariesIllustration,
};
