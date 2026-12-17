import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import AlertVariantsIllustration from "./illustration";

export const alertVariantsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/styles/alertVariants",
  title: "Alert Variants",
  description: "Extra variants for Material UI's Alert",
  icon: <ReportProblemOutlinedIcon />,
  illustration: AlertVariantsIllustration,
};
