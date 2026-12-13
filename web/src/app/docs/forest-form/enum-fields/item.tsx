import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { formEnumAutocompleteNavItem } from "./FormEnumAutocomplete/item";
import { formEnumCheckboxGroupNavItem } from "./FormEnumCheckboxGroup/item";
import { formEnumRadioGroupNavItem } from "./FormEnumRadioGroup/item";
import { formEnumSelectNavItem } from "./FormEnumSelect/item";
import { formEnumSliderNavItem } from "./FormEnumSlider/item";
import { formEnumToggleButtonGroupNavItem } from "./FormEnumToggleButtonGroup/item";
import EnumFieldsIllustration from "./illustration";

export const formEnumFieldsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/enum-fields",
  title: "Enum Fields",
  description:
    "Fields offering an enum's labels from @forest/ui, bound to react-hook-form fields holding the enum's values.",
  illustration: EnumFieldsIllustration,
  children: [
    formEnumSelectNavItem,
    formEnumRadioGroupNavItem,
    formEnumCheckboxGroupNavItem,
    formEnumToggleButtonGroupNavItem,
    formEnumAutocompleteNavItem,
    formEnumSliderNavItem,
  ],
};
