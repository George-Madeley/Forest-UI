import { buttonBaseClasses } from "@mui/material/ButtonBase";
import { drawerClasses } from "@mui/material/Drawer";
import { listItemIconClasses } from "@mui/material/ListItemIcon";
import { listItemTextClasses } from "@mui/material/ListItemText";
import { listSubheaderClasses } from "@mui/material/ListSubheader";
import { typographyClasses } from "@mui/material/Typography";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";

import DocumentContainer from "~/components/layout/DocumentContainer";

import { flatLearnNavItem, learnNavItem } from "./item";

export default async function Layout({ children }: LayoutProps<"/learn">) {
  return (
    <DashboardLayout
      disableCollapsibleSidebar
      navigation={learnNavItem}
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
          [`& .${listItemTextClasses.root} > .${typographyClasses.root}`]: {
            textOverflow: "ellipsis",
            overflow: "hidden",
            whiteSpace: "nowrap",
          },
        },
      }}
    >
      <DocumentContainer routeNavigationMap={flatLearnNavItem}>
        {children}
      </DocumentContainer>
    </DashboardLayout>
  );
}
