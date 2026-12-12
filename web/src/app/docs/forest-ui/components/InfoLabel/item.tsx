import InfoIcon from "@mui/icons-material/Info";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import InfoLabelIllustration from "./illustration";

export const infoLabelNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/InfoLabel",
  title: "Info Label",
  description:
    "InfoLabel allows the user to wrap any component with an accommodating info button and an optional label.",
  icon: <InfoIcon />,
  illustration: InfoLabelIllustration,
};
