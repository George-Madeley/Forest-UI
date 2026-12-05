import DataObjectIcon from "@mui/icons-material/DataObject";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import CollectionsIllustration from "./illustration";

export const collectionsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/collections",
  title: "Collections",
  description: "Helpers for transforming objects and other collections.",
  icon: <DataObjectIcon />,
  illustration: CollectionsIllustration,
};
