import CodeIcon from "@mui/icons-material/Code";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import IsHtmlIllustration from "./illustration";

export const isHtmlNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/isHtml",
  title: "Is HTML",
  description: "Checks whether a string contains raw HTML markup.",
  icon: <CodeIcon />,
  illustration: IsHtmlIllustration,
};
