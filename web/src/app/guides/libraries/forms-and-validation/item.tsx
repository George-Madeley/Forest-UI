import FactCheckIcon from "@mui/icons-material/FactCheck";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesFormsAndValidationIllustration from "./illustration";

export const librariesFormsAndValidationNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/forms-and-validation",
  title: "Forms and validation",
  description:
    "React Hook Form for forms, and Zod rather than Yup for validation.",
  icon: <FactCheckIcon />,
  illustration: LibrariesFormsAndValidationIllustration,
};
