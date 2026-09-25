import DashboardLayout from "@forest/ui/components/DashboardLayout";
import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import { buttonBaseClasses } from "@mui/material/ButtonBase";
import { drawerClasses } from "@mui/material/Drawer";
import { listItemIconClasses } from "@mui/material/ListItemIcon";
import { listItemTextClasses } from "@mui/material/ListItemText";
import { listSubheaderClasses } from "@mui/material/ListSubheader";
import { typographyClasses } from "@mui/material/Typography";

import DocumentContainer from "~/components/layout/DocumentContainer";
import branding from "~/styles/branding";

import { flatLearnNavItem, learnNavItem } from "./item";

export default async function Layout({ children }: LayoutProps<"/learn">) {
  return (
    <DashboardLayout
      branding={branding}
      disableCollapsibleSidebar
      drawerExpandedWidth={240}
      hideIcons
      navigation={learnNavItem}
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
          [`& .${listItemTextClasses.root} > .${typographyClasses.root}`]: {
            textOverflow: "ellipsis",
            overflow: "hidden",
            whiteSpace: "nowrap",
          },
        },
      }}
    >
      <DocumentContainer
        hideIcons
        navigation={learnNavItem}
        routeNavigationMap={flatLearnNavItem}
      >
        {children}
      </DocumentContainer>
    </DashboardLayout>
  );
}
