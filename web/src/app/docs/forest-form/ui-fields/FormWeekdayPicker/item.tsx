import DateRangeIcon from "@mui/icons-material/DateRange";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormWeekdayPickerIllustration from "./illustration";

export const formWeekdayPickerNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormWeekdayPicker",
  title: "Form Weekday Picker",
  description:
    "Forest UI's WeekdayPicker bound to a react-hook-form list of days.",
  icon: <DateRangeIcon />,
  illustration: FormWeekdayPickerIllustration,
};
