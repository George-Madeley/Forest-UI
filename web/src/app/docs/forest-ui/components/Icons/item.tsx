import FaceIcon from "@mui/icons-material/Face";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import IconsIllustration from "./illustration";

export const iconsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/Icons",
  title: "Icons",
  description:
    "A collection of custom made Icons that adhere to the MUI standard",
  icon: <FaceIcon />,
  illustration: IconsIllustration,
};
