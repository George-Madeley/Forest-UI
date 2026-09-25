import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { awesomeIconNavItem } from "./AwesomeIcon/item";
import { coordinateFieldNavItem } from "./CoordinateField/item";
import { dashboardLayoutNavItem } from "./DashboardLayout/item";
import { iconsNavItem } from "./Icons/item";
import { iconStatusNavItem } from "./IconStatus/item";
import { infoButtonNavItem } from "./InfoButton/item";
import { infoLabelNavItem } from "./InfoLabel/item";
import { pageContainerNavItem } from "./PageContainer/item";
import { passwordFieldNavItem } from "./PasswordField/item";
import { phoneFieldNavItem } from "./PhoneField/item";
import { plateButtonNavItem } from "./PlateButton/item";
import { responsiveButtonNavItem } from "./ResponsiveButton/item";
import { toggleFormNavItem } from "./ToggleForm/item";

export const componentsNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/components",
  title: "Components",
  description: "A collection of Forest-UI components.",
  children: [
    awesomeIconNavItem,
    coordinateFieldNavItem,
    dashboardLayoutNavItem,
    iconsNavItem,
    iconStatusNavItem,
    infoButtonNavItem,
    infoLabelNavItem,
    pageContainerNavItem,
    passwordFieldNavItem,
    phoneFieldNavItem,
    plateButtonNavItem,
    responsiveButtonNavItem,
    toggleFormNavItem,
  ].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
