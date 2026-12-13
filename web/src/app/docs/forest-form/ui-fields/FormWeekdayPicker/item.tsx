import DateRangeIcon from "@mui/icons-material/DateRange";
import type { Route } from "next";

import WeekdayPickerIllustration from "~/app/docs/forest-ui/fields/WeekdayPicker/illustration";
import { NavigationItemExt } from "~/types/global";

export const formWeekdayPickerNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormWeekdayPicker",
  title: "Form Weekday Picker",
  description:
    "Forest UI's WeekdayPicker bound to a react-hook-form list of days.",
  icon: <DateRangeIcon />,
  illustration: WeekdayPickerIllustration,
};
