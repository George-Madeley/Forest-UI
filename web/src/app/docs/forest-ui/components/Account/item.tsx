import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import AccountIllustration from "./illustration";

export const accountNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/Account",
  title: "Account",
  description:
    "The signed-in user's avatar and account menu, or a sign-in button",
  icon: <AccountCircleIcon />,
  illustration: AccountIllustration,
};
