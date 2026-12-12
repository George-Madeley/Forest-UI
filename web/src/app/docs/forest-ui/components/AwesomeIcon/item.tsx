import FaceIcon from "@mui/icons-material/Face";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import AwesomeIconIllustration from "./illustration";

export const awesomeIconNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/AwesomeIcon",
  title: "Awesome Icon",
  description:
    "AwesomeIcon is a Material UI wrapper around FontAwesome icons ensuring these third-party icons adhere to the Material UI standard.",
  icon: <FaceIcon />,
  illustration: AwesomeIconIllustration,
};
