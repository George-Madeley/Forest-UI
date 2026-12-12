import DateRangeIcon from "@mui/icons-material/DateRange";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import WeekdayPickerIllustration from "./illustration";

export const weekdayPickerNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/fields/WeekdayPicker",
  title: "WeekdayPicker",
  description: "A row of toggle buttons to pick days of the week",
  icon: <DateRangeIcon />,
  illustration: WeekdayPickerIllustration,
};
