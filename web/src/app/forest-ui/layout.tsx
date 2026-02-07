import { buttonBaseClasses } from "@mui/material/ButtonBase";
import { drawerClasses } from "@mui/material/Drawer";
import { listItemIconClasses } from "@mui/material/ListItemIcon";
import { listSubheaderClasses } from "@mui/material/ListSubheader";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { PropsWithChildren } from "react";

import DocumentContainer from "~/components/layout/DocumentContainer";

import { flatForestUiNavItem, forestUiNavItem } from "./item";

export default function Layout(props: PropsWithChildren) {
  return (
    <DashboardLayout
      disableCollapsibleSidebar
      navigation={forestUiNavItem}
      sidebarExpandedWidth={240}
      sx={{
        [`& .${drawerClasses.root}`]: {
          [`& .${buttonBaseClasses.root}`]: {
            pt: 0,
            pb: 0,
            height: "32px",
          },
          [`& .${listSubheaderClasses.root}`]: {
            color: "text.primary",
          },
          [`& .${listItemIconClasses.root}`]: {
            display: "none",
          },
        },
      }}
    >
      <DocumentContainer routeNavigationMap={flatForestUiNavItem}>
        {props.children}
      </DocumentContainer>
    </DashboardLayout>
  );
}
