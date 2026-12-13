import FlagIcon from "@mui/icons-material/Flag";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import SeverityIllustration from "./illustration";

export const formSeverityNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/severity",
  title: "Severity",
  description:
    "Colours a field, its label and its helper text as an error, a warning, a note or a confirmation.",
  icon: <FlagIcon />,
  illustration: SeverityIllustration,
};
