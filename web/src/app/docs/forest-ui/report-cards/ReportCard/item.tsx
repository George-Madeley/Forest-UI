import AssignmentIcon from "@mui/icons-material/Assignment";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ReportCardIllustration from "./illustration";

export const reportCardNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/report-cards/ReportCard",
  title: "Report Card",
  description:
    "A card with a mesh header, an icon, a heading, a message and buttons, for reporting a state such as an error or loading.",
  icon: <AssignmentIcon />,
  illustration: ReportCardIllustration,
};
