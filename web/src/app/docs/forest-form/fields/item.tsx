import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { formAutocompleteNavItem } from "./FormAutocomplete/item";
import { formCheckboxNavItem } from "./FormCheckbox/item";
import { formCheckboxGroupNavItem } from "./FormCheckboxGroup/item";
import { formRadioGroupNavItem } from "./FormRadioGroup/item";
import { formRatingNavItem } from "./FormRating/item";
import { formSelectNavItem } from "./FormSelect/item";
import { formSliderNavItem } from "./FormSlider/item";
import { formSwitchNavItem } from "./FormSwitch/item";
import { formTextFieldNavItem } from "./FormTextField/item";
import { formToggleButtonGroupNavItem } from "./FormToggleButtonGroup/item";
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
    formAutocompleteNavItem,
    formSwitchNavItem,
    formCheckboxNavItem,
    formCheckboxGroupNavItem,
    formRadioGroupNavItem,
    formToggleButtonGroupNavItem,
    formSliderNavItem,
    formRatingNavItem,
  ],
};
