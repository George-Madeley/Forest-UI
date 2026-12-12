import SellIcon from "@mui/icons-material/Sell";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ChipsFieldIllustration from "./illustration";

export const chipsFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/fields/ChipsField",
  title: "Chips Field",
  description:
    "A text field that turns entries into removable chips, with separators, normalisation and validation",
  icon: <SellIcon />,
  illustration: ChipsFieldIllustration,
};
