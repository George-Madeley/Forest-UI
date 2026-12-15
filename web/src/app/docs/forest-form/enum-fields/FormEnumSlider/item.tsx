import LinearScaleIcon from "@mui/icons-material/LinearScale";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormEnumSliderIllustration from "./illustration";

export const formEnumSliderNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/enum-fields/FormEnumSlider",
  title: "Form Enum Slider",
  description:
    "A Slider stepping through an enum's labels, bound to a react-hook-form field holding the enum's value.",
  icon: <LinearScaleIcon />,
  illustration: FormEnumSliderIllustration,
};
