import TuneIcon from "@mui/icons-material/Tune";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormSliderIllustration from "./illustration";

export const formSliderNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/fields/FormSlider",
  title: "Form Slider",
  description:
    "MUI's Slider bound to react-hook-form, holding a number or a range.",
  icon: <TuneIcon />,
  illustration: FormSliderIllustration,
};
