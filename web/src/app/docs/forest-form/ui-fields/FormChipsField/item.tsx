import SellIcon from "@mui/icons-material/Sell";
import type { Route } from "next";

import ChipsFieldIllustration from "~/app/docs/forest-ui/fields/ChipsField/illustration";
import { NavigationItemExt } from "~/types/global";

export const formChipsFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormChipsField",
  title: "Form Chips Field",
  description:
    "Forest UI's ChipsField bound to a react-hook-form list of strings.",
  icon: <SellIcon />,
  illustration: ChipsFieldIllustration,
};
