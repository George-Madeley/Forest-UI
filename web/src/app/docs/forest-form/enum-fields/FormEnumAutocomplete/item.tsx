import ManageSearchIcon from "@mui/icons-material/ManageSearch";
import type { Route } from "next";

import FormAutocompleteIllustration from "~/app/docs/forest-form/fields/FormAutocomplete/illustration";
import { NavigationItemExt } from "~/types/global";

export const formEnumAutocompleteNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/enum-fields/FormEnumAutocomplete",
  title: "Form Enum Autocomplete",
  description:
    "An Autocomplete offering an enum's labels, bound to a react-hook-form field holding the enum's value or values.",
  icon: <ManageSearchIcon />,
  illustration: FormAutocompleteIllustration,
};
