import LockIcon from "@mui/icons-material/Lock";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import AuthGuardIllustration from "./illustration";

export const authGuardNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/AuthGuard",
  title: "Auth Guard",
  description:
    "Shows pages only to signed-in users, sending the others to sign in and back.",
  icon: <LockIcon />,
  illustration: AuthGuardIllustration,
};
