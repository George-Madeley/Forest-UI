import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LoadingStatusIllustration from "./illustration";

export const loadingStatusNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/LoadingStatus",
  title: "LoadingStatus",
  description:
    "A loading card matching ErrorStatus, with a spinning or filling ring; full-page or inside a container.",
  icon: <HourglassEmptyIcon />,
  illustration: LoadingStatusIllustration,
};
