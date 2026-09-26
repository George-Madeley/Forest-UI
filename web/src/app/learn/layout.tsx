import DashboardLayout from "@forest/ui/components/DashboardLayout";
import ThemeSwitcher from "@forest/ui/components/ThemeSwitcher";
import { drawerClasses } from "@mui/material/Drawer";
import { listItemTextClasses } from "@mui/material/ListItemText";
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
      size="small"
      slots={{
        toolbarActions: <ThemeSwitcher />,
      }}
      sx={{
        [`& .${drawerClasses.root}`]: {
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
