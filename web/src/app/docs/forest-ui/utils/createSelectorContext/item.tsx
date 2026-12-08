import AccountTreeIcon from "@mui/icons-material/AccountTree";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import CreateSelectorContextIllustration from "./illustration";

export const createSelectorContextNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/createSelectorContext",
  title: "Create Selector Context",
  description:
    "A context whose consumers re-render only when the slice they select changes.",
  icon: <AccountTreeIcon />,
  illustration: CreateSelectorContextIllustration,
};
