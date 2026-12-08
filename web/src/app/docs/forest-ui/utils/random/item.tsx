import CasinoIcon from "@mui/icons-material/Casino";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import RandomIllustration from "./illustration";

export const randomNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/random",
  title: "Random",
  description:
    "Random identifiers that also work on pages served over plain HTTP.",
  icon: <CasinoIcon />,
  illustration: RandomIllustration,
};
