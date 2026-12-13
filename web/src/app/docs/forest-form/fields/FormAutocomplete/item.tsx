import ManageSearchIcon from "@mui/icons-material/ManageSearch";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormAutocompleteIllustration from "./illustration";

export const formAutocompleteNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/fields/FormAutocomplete",
  title: "Form Autocomplete",
  description:
    "MUI's Autocomplete bound to react-hook-form, holding the chosen option or options.",
  icon: <ManageSearchIcon />,
  illustration: FormAutocompleteIllustration,
};
