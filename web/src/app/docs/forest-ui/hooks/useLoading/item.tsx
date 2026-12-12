import HourglassTopIcon from "@mui/icons-material/HourglassTop";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseLoadingIllustration from "./illustration";

export const useLoadingNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useLoading",
  title: "useLoading",
  description:
    "Wraps an async function with a loading flag that is true while it runs, even when it rejects.",
  icon: <HourglassTopIcon />,
  illustration: UseLoadingIllustration,
};
