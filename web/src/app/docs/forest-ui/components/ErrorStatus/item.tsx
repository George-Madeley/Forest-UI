import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ErrorStatusIllustration from "./illustration";

export const errorStatusNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/ErrorStatus",
  title: "ErrorStatus",
  description:
    "A card for an error status such as 404 or 500, or a caught error, with buttons to go home, back or try again.",
  icon: <ReportProblemIcon />,
  illustration: ErrorStatusIllustration,
};
