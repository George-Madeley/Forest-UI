import CalculateIcon from "@mui/icons-material/Calculate";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import NumbersIllustration from "./illustration";

export const numbersNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/numbers",
  title: "Numbers",
  description: "Helpers for rounding, restricting and formatting numbers.",
  icon: <CalculateIcon />,
  illustration: NumbersIllustration,
};
