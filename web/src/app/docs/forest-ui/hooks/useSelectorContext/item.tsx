import AccountTreeIcon from "@mui/icons-material/AccountTree";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseSelectorContextIllustration from "./illustration";

export const useSelectorContextNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useSelectorContext",
  title: "useSelectorContext",
  description:
    "Read a slice of a context, re-rendering only when that slice changes.",
  icon: <AccountTreeIcon />,
  illustration: UseSelectorContextIllustration,
};
