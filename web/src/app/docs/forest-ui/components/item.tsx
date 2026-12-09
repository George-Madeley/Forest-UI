import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { accountNavItem } from "./Account/item";
import { awesomeIconNavItem } from "./AwesomeIcon/item";
import { buttonDropdownNavItem } from "./ButtonDropdown/item";
import { coordinateFieldNavItem } from "./CoordinateField/item";
import { dashboardLayoutNavItem } from "./DashboardLayout/item";
import { errorBoundaryNavItem } from "./ErrorBoundary/item";
import { errorReportNavItem } from "./ErrorReport/item";
import { fileButtonNavItem } from "./FileButton/item";
import { fileDropZoneNavItem } from "./FileDropZone/item";
import { iconsNavItem } from "./Icons/item";
import { iconStatusNavItem } from "./IconStatus/item";
import ComponentsIllustration from "./illustration";
import { infoLabelNavItem } from "./InfoLabel/item";
import { loadingReportNavItem } from "./LoadingReport/item";
import { pageContainerNavItem } from "./PageContainer/item";
import { passwordFieldNavItem } from "./PasswordField/item";
import { phoneFieldNavItem } from "./PhoneField/item";
import { plateButtonNavItem } from "./PlateButton/item";
import { remoteIconNavItem } from "./RemoteIcon/item";
import { reportCardNavItem } from "./ReportCard/item";
import { responsiveButtonNavItem } from "./ResponsiveButton/item";
import { scrollToTopNavItem } from "./ScrollToTop/item";
import { toggleFormNavItem } from "./ToggleForm/item";

export const componentsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components",
  title: "Components",
  description: "A collection of Forest-UI components.",
  illustration: ComponentsIllustration,
  children: [
    loadingReportNavItem,
    errorBoundaryNavItem,
    errorReportNavItem,
    reportCardNavItem,
    accountNavItem,
    buttonDropdownNavItem,
    awesomeIconNavItem,
    coordinateFieldNavItem,
    dashboardLayoutNavItem,
    fileButtonNavItem,
    fileDropZoneNavItem,
    iconsNavItem,
    iconStatusNavItem,
    infoLabelNavItem,
    pageContainerNavItem,
    passwordFieldNavItem,
    phoneFieldNavItem,
    plateButtonNavItem,
    remoteIconNavItem,
    responsiveButtonNavItem,
    scrollToTopNavItem,
    toggleFormNavItem,
  ].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
