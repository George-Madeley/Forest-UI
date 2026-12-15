import LocationOnIcon from "@mui/icons-material/LocationOn";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormCoordinateFieldIllustration from "./illustration";

export const formCoordinateFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormCoordinateField",
  title: "Form Coordinate Field",
  description:
    "Forest UI's CoordinateField bound to react-hook-form, in any of its formats.",
  icon: <LocationOnIcon />,
  illustration: FormCoordinateFieldIllustration,
};
