import ScienceIcon from "@mui/icons-material/Science";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import RenderWithProvidersIllustration from "./illustration";

export const renderWithProvidersNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/renderWithProviders",
  title: "Render With Providers",
  description:
    "Renders a component in tests inside an MUI theme and a stub router, as Forest-UI's components expect.",
  icon: <ScienceIcon />,
  illustration: RenderWithProvidersIllustration,
};
