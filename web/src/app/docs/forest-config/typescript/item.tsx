import DataObjectIcon from "@mui/icons-material/DataObject";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import TypeScriptIllustration from "./illustration";

export const configTypeScriptNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-config/typescript",
  title: "TypeScript",
  description: "Base tsconfig files for browser apps and Node scripts.",
  icon: <DataObjectIcon />,
  illustration: TypeScriptIllustration,
};
