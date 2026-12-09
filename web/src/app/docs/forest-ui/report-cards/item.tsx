import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { errorReportNavItem } from "./ErrorReport/item";
import ReportCardsIllustration from "./illustration";
import { loadingReportNavItem } from "./LoadingReport/item";
import { reportCardNavItem } from "./ReportCard/item";

export const reportCardsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/report-cards",
  title: "Report Cards",
  description:
    "Cards that report a state, such as an error or loading, in a dashboard, a panel or a page of their own.",
  illustration: ReportCardsIllustration,
  children: [reportCardNavItem, errorReportNavItem, loadingReportNavItem],
};
