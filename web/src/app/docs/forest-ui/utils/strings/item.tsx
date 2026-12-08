import TextFieldsIcon from "@mui/icons-material/TextFields";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import StringsIllustration from "./illustration";

export const stringsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/strings",
  title: "Strings",
  description:
    "Helpers for formatting strings, serial numbers and MAC addresses.",
  icon: <TextFieldsIcon />,
  illustration: StringsIllustration,
};
