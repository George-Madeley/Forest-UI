import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LoadingReportIllustration from "./illustration";

export const loadingReportNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/report-cards/LoadingReport",
  title: "Loading Report",
  description:
    "A loading card matching ErrorReport, with a spinning or filling ring; full-page or inside a container.",
  icon: <HourglassEmptyIcon />,
  illustration: LoadingReportIllustration,
};
