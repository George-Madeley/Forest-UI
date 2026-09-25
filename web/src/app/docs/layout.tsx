import DashboardLayout from "@forest/ui/components/DashboardLayout";
import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import { buttonBaseClasses } from "@mui/material/ButtonBase";
import { drawerClasses } from "@mui/material/Drawer";
import { listItemIconClasses } from "@mui/material/ListItemIcon";
import { listSubheaderClasses } from "@mui/material/ListSubheader";
import { PropsWithChildren } from "react";

import DocumentContainer from "~/components/layout/DocumentContainer";
import branding from "~/styles/branding";

import { flatForestUiNavItem, forestUiNavItem } from "./item";

export default function Layout(props: PropsWithChildren) {
  return (
    <DashboardLayout
      branding={branding}
      disableCollapsibleSidebar
      drawerExpandedWidth={240}
      hideIcons
      navigation={forestUiNavItem}
      slots={{
        toolbarActions: <ThemeSwitcher />,
      }}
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
      <DocumentContainer
        hideIcons
        navigation={forestUiNavItem}
        routeNavigationMap={flatForestUiNavItem}
      >
        {props.children}
      </DocumentContainer>
    </DashboardLayout>
  );
}
