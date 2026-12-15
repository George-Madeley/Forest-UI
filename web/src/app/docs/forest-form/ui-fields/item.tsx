import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { formChipsFieldNavItem } from "./FormChipsField/item";
import { formCoordinateFieldNavItem } from "./FormCoordinateField/item";
import { formIpAddressFieldNavItem } from "./FormIpAddressField/item";
import { formMacAddressFieldNavItem } from "./FormMacAddressField/item";
import { formOtpFieldNavItem } from "./FormOtpField/item";
import { formPasswordFieldNavItem } from "./FormPasswordField/item";
import { formPhoneFieldNavItem } from "./FormPhoneField/item";
import { formWeekdayPickerNavItem } from "./FormWeekdayPicker/item";
import UiFieldsIllustration from "./illustration";

export const formUiFieldsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields",
  title: "Forest UI Fields",
  description:
    "Forest UI's fields bound to react-hook-form, each in an InfoLabel with a helper text.",
  illustration: UiFieldsIllustration,
  children: [
    formPasswordFieldNavItem,
    formPhoneFieldNavItem,
    formIpAddressFieldNavItem,
    formMacAddressFieldNavItem,
    formChipsFieldNavItem,
    formOtpFieldNavItem,
    formWeekdayPickerNavItem,
    formCoordinateFieldNavItem,
  ],
};
