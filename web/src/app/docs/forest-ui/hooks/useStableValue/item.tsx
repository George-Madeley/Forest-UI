import AnchorIcon from "@mui/icons-material/Anchor";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseStableValueIllustration from "./illustration";

export const useStableValueNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useStableValue",
  title: "useStableValue",
  description:
    "Keeps the same object while a value's contents are unchanged, so a new object each render does not rerun effects.",
  icon: <AnchorIcon />,
  illustration: UseStableValueIllustration,
};
