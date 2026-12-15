import SellIcon from "@mui/icons-material/Sell";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormChipsFieldIllustration from "./illustration";

export const formChipsFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormChipsField",
  title: "Form Chips Field",
  description:
    "Forest UI's ChipsField bound to a react-hook-form list of strings.",
  icon: <SellIcon />,
  illustration: FormChipsFieldIllustration,
};
