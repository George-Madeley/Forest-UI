import StarIcon from "@mui/icons-material/Star";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormRatingIllustration from "./illustration";

export const formRatingNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/fields/FormRating",
  title: "Form Rating",
  description:
    "MUI's Rating bound to react-hook-form, its stars named by the InfoLabel.",
  icon: <StarIcon />,
  illustration: FormRatingIllustration,
};
