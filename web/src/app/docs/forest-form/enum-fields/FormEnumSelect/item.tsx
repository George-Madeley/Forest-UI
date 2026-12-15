import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormEnumSelectIllustration from "./illustration";

export const formEnumSelectNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/enum-fields/FormEnumSelect",
  title: "Form Enum Select",
  description:
    "A select offering an enum's labels, bound to a react-hook-form field holding the enum's value.",
  icon: <FormatListBulletedIcon />,
  illustration: FormEnumSelectIllustration,
};
