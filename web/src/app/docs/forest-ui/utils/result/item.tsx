import CallSplitIcon from "@mui/icons-material/CallSplit";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ResultIllustration from "./illustration";

export const resultNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/result",
  title: "Result",
  description:
    "A typed value-or-error outcome, for operations that can fail without throwing.",
  icon: <CallSplitIcon />,
  illustration: ResultIllustration,
};
