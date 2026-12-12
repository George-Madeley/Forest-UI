import ShieldIcon from "@mui/icons-material/Shield";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ErrorBoundaryIllustration from "./illustration";

export const errorBoundaryNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/ErrorBoundary",
  title: "Error Boundary",
  description:
    "Catches errors thrown by its children and shows an error page with a Try again button.",
  icon: <ShieldIcon />,
  illustration: ErrorBoundaryIllustration,
};
