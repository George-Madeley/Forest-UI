import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import PrettierIllustration from "./illustration";

export const configPrettierNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-config/prettier",
  title: "Prettier",
  description: "The shared Prettier options.",
  icon: <FormatAlignLeftIcon />,
  illustration: PrettierIllustration,
};
