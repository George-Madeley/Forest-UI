import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { formCheckboxNavItem } from "./FormCheckbox/item";
import { formSelectNavItem } from "./FormSelect/item";
import { formSwitchNavItem } from "./FormSwitch/item";
import { formTextFieldNavItem } from "./FormTextField/item";
import FieldsIllustration from "./illustration";

export const formFieldsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/fields",
  title: "Fields",
  description:
    "MUI's inputs bound to react-hook-form, each in an InfoLabel with a helper text.",
  illustration: FieldsIllustration,
  children: [
    formTextFieldNavItem,
    formSelectNavItem,
    formSwitchNavItem,
    formCheckboxNavItem,
  ],
};
