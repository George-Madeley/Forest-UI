import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ErrorReportIllustration from "./illustration";

export const errorReportNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/report-cards/ErrorReport",
  title: "Error Report",
  description:
    "A card for an error status such as 404 or 500, or a caught error, with buttons to go home, back or try again.",
  icon: <ReportProblemIcon />,
  illustration: ErrorReportIllustration,
};
