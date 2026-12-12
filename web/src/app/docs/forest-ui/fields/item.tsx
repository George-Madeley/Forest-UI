import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { chipsFieldNavItem } from "./ChipsField/item";
import { coordinateFieldNavItem } from "./CoordinateField/item";
import FieldsIllustration from "./illustration";
import { ipAddressFieldNavItem } from "./IpAddressField/item";
import { macAddressFieldNavItem } from "./MacAddressField/item";
import { otpFieldNavItem } from "./OtpField/item";
import { passwordFieldNavItem } from "./PasswordField/item";
import { phoneFieldNavItem } from "./PhoneField/item";
import { weekdayPickerNavItem } from "./WeekdayPicker/item";

export const fieldsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/fields",
  title: "Fields",
  description:
    "Form inputs for values a plain text field can't check or shape on its own, such as addresses, codes, coordinates and schedules.",
  illustration: FieldsIllustration,
  children: [
    chipsFieldNavItem,
    coordinateFieldNavItem,
    ipAddressFieldNavItem,
    macAddressFieldNavItem,
    otpFieldNavItem,
    passwordFieldNavItem,
    phoneFieldNavItem,
    weekdayPickerNavItem,
  ],
};
